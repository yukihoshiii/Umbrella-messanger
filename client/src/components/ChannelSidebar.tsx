import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';
import { Hash, Volume2, ChevronDown, Plus } from 'lucide-react-native';

const ChannelSidebar = ({ guildName, activeChannelId, onSelectChannel }: any) => {
    const channels = [
        { id: '1', name: 'general', type: 'text' },
        { id: '2', name: 'development', type: 'text' },
        { id: '3', name: 'voice-chat', type: 'voice' },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.guildTitle}>{guildName}</Text>
                <ChevronDown color={theme.colors.white} size={20} />
            </View>

            <ScrollView style={styles.channelList}>
                <View style={styles.category}>
                    <View style={styles.categoryHeader}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <ChevronDown color={theme.colors.textMuted} size={12} />
                            <Text style={styles.categoryText}>TEXT CHANNELS</Text>
                        </View>
                        <Plus color={theme.colors.textMuted} size={16} />
                    </View>

                    {channels.filter(c => c.type === 'text').map(channel => (
                        <TouchableOpacity
                            key={channel.id}
                            style={[styles.channelItem, activeChannelId === channel.id && styles.activeChannel]}
                            onPress={() => onSelectChannel(channel)}
                        >
                            <Hash color={theme.colors.textMuted} size={20} />
                            <Text style={[styles.channelText, activeChannelId === channel.id && styles.activeText]}>{channel.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.category}>
                    <View style={styles.categoryHeader}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <ChevronDown color={theme.colors.textMuted} size={12} />
                            <Text style={styles.categoryText}>VOICE CHANNELS</Text>
                        </View>
                        <Plus color={theme.colors.textMuted} size={16} />
                    </View>

                    {channels.filter(c => c.type === 'voice').map(channel => (
                        <TouchableOpacity
                            key={channel.id}
                            style={[styles.channelItem, activeChannelId === channel.id && styles.activeChannel]}
                            onPress={() => onSelectChannel(channel)}
                        >
                            <Volume2 color={theme.colors.textMuted} size={20} />
                            <Text style={[styles.channelText, activeChannelId === channel.id && styles.activeText]}>{channel.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.channelList,
    },
    header: {
        height: 48,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: theme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: '#26272b',
    },
    guildTitle: {
        color: theme.colors.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
    channelList: {
        padding: theme.spacing.sm,
    },
    category: {
        marginTop: theme.spacing.md,
    },
    categoryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
        marginBottom: 4,
    },
    categoryText: {
        color: theme.colors.textMuted,
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 4,
    },
    channelItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        paddingHorizontal: 8,
        borderRadius: theme.borderRadius.sm,
        marginBottom: 2,
    },
    activeChannel: {
        backgroundColor: theme.colors.activeChannel,
    },
    channelText: {
        color: theme.colors.textMuted,
        fontSize: 15,
        marginLeft: theme.spacing.sm,
        fontWeight: '500',
    },
    activeText: {
        color: theme.colors.white,
    }
});

export default ChannelSidebar;
