import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { theme } from '../styles/theme';
import { Hash, Send, PlusCircle, Gift, Sticker, Smile } from 'lucide-react-native';
import socketService from '../services/socket.service';
import { useAuth } from '../context/AuthContext';

const ChatScreen = ({ route }: any) => {
    const { channelName = 'general', channelId = '1' } = route?.params || {};
    const { user, token } = useAuth();
    const [messages, setMessages] = useState<any[]>([]);
    const [inputText, setInputText] = useState('');

    useEffect(() => {
        if (token) {
            socketService.connect(token);
            socketService.joinChannel(channelId);

            socketService.onNewMessage((message) => {
                setMessages((prev) => [...prev, message]);
            });
        }

        return () => {
            socketService.disconnect();
        };
    }, [channelId, token]);

    const handleSendMessage = () => {
        if (inputText.trim()) {
            socketService.sendMessage(channelId, inputText);
            setInputText('');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Hash color={theme.colors.textMuted} size={20} />
                <Text style={styles.headerTitle}>{channelName}</Text>
            </View>

            <FlatList
                data={messages}
                keyExtractor={(item, index) => item.id || index.toString()}
                renderItem={({ item }) => (
                    <View style={styles.messageItem}>
                        <View style={styles.avatarPlaceholder} />
                        <View style={styles.messageContent}>
                            <View style={styles.messageHeader}>
                                <Text style={styles.senderName}>{item.sender_email || 'User'}</Text>
                                <Text style={styles.messageTime}>
                                    {item.created_at ? new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
                                </Text>
                            </View>
                            <Text style={styles.messageText}>{item.content}</Text>
                        </View>
                    </View>
                )}
                contentContainerStyle={styles.messageList}
            />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={80}>
                <View style={styles.inputContainer}>
                    <TouchableOpacity style={styles.iconButton}>
                        <PlusCircle color={theme.colors.textMuted} size={24} />
                    </TouchableOpacity>
                    <TextInput
                        style={styles.input}
                        placeholder={`Message #${channelName}`}
                        placeholderTextColor={theme.colors.textMuted}
                        value={inputText}
                        onChangeText={setInputText}
                        onSubmitEditing={handleSendMessage}
                    />
                    <View style={styles.inputActions}>
                        {inputText.length > 0 ? (
                            <TouchableOpacity onPress={handleSendMessage}>
                                <Send color={theme.colors.blurple} size={24} />
                            </TouchableOpacity>
                        ) : (
                            <>
                                <Gift color={theme.colors.textMuted} size={24} />
                                <Sticker color={theme.colors.textMuted} size={24} style={{ marginHorizontal: 12 }} />
                                <Smile color={theme.colors.textMuted} size={24} />
                            </>
                        )}
                    </View>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.chatBackground,
    },
    header: {
        height: 48,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: theme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: '#26272b',
        backgroundColor: theme.colors.chatBackground,
    },
    headerTitle: {
        color: theme.colors.white,
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: theme.spacing.sm,
    },
    messageList: {
        padding: theme.spacing.md,
    },
    messageItem: {
        flexDirection: 'row',
        marginBottom: theme.spacing.lg,
    },
    avatarPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: theme.colors.blurple,
        marginRight: theme.spacing.md,
    },
    messageContent: {
        flex: 1,
    },
    messageHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    senderName: {
        color: theme.colors.white,
        fontWeight: 'bold',
        fontSize: 16,
        marginRight: theme.spacing.sm,
    },
    messageTime: {
        color: theme.colors.textMuted,
        fontSize: 12,
    },
    messageText: {
        color: theme.colors.text,
        fontSize: 15,
        lineHeight: 20,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.inputBackground,
        margin: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        paddingHorizontal: theme.spacing.sm,
        height: 44,
    },
    input: {
        flex: 1,
        color: theme.colors.white,
        paddingHorizontal: theme.spacing.sm,
    },
    iconButton: {
        padding: 4,
    },
    inputActions: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 8,
    }
});

export default ChatScreen;
