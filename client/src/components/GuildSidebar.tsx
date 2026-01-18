import React from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { theme } from '../styles/theme';
import { Plus } from 'lucide-react-native';

const GuildSidebar = ({ activeGuildId, onSelectGuild }: any) => {
    const guilds = [
        { id: '1', name: 'Umbrella', icon: null },
        { id: '2', name: 'ZFH', icon: null },
    ];

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <TouchableOpacity
                    style={[styles.guildIcon, activeGuildId === '1' && styles.activeGuild]}
                    onPress={() => onSelectGuild(guilds[0])}
                >
                    <View style={[styles.placeholder, { backgroundColor: theme.colors.blurple }]}>
                        <Plus color={theme.colors.white} size={24} />
                    </View>
                </TouchableOpacity>

                <View style={styles.separator} />

                {guilds.map((guild) => (
                    <TouchableOpacity
                        key={guild.id}
                        style={[styles.guildIcon, activeGuildId === guild.id && styles.activeGuild]}
                        onPress={() => onSelectGuild(guild)}
                    >
                        <View style={[styles.placeholder, { backgroundColor: theme.colors.channelList }]}>
                            <Plus color={theme.colors.text} size={24} />
                        </View>
                    </TouchableOpacity>
                ))}

                <TouchableOpacity style={styles.addGuild}>
                    <View style={[styles.placeholder, { backgroundColor: theme.colors.chatBackground }]}>
                        <Plus color={theme.colors.green} size={24} />
                    </View>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 72,
        backgroundColor: theme.colors.serverList,
        paddingTop: 10,
    },
    scrollContent: {
        alignItems: 'center',
    },
    guildIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginBottom: 8,
        overflow: 'hidden',
    },
    activeGuild: {
        borderRadius: 16,
        backgroundColor: theme.colors.blurple,
    },
    placeholder: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    separator: {
        height: 2,
        width: 32,
        backgroundColor: theme.colors.channelList,
        marginBottom: 8,
        borderRadius: 1,
    },
    addGuild: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginTop: 4,
    }
});

export default GuildSidebar;
