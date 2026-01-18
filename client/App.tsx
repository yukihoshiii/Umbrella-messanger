import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, ActivityIndicator } from 'react-native';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import RegisterScreen from './src/screens/RegisterScreen';
import ChatScreen from './src/screens/ChatScreen';
import GuildSidebar from './src/components/GuildSidebar';
import ChannelSidebar from './src/components/ChannelSidebar';
import { theme } from './src/styles/theme';

const MainContent = () => {
  const { user, isLoading } = useAuth();
  const [activeGuild, setActiveGuild] = useState({ id: '1', name: 'Umbrella' });
  const [activeChannel, setActiveChannel] = useState({ id: '1', name: 'general' });

  if (isLoading) {
    return (
      <View style={[styles.appContainer, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={theme.colors.blurple} />
      </View>
    );
  }

  if (!user) {
    return <RegisterScreen />;
  }

  return (
    <View style={styles.appContainer}>
      <GuildSidebar activeGuildId={activeGuild.id} onSelectGuild={(guild: any) => setActiveGuild(guild)} />
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View style={{ width: 240 }}>
          <ChannelSidebar
            guildName={activeGuild.name}
            activeChannelId={activeChannel.id}
            onSelectChannel={(channel: any) => setActiveChannel(channel)}
          />
        </View>
        <ChatScreen route={{ params: { channelName: activeChannel.name } }} />
      </View>
    </View>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <MainContent />
      </SafeAreaView>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.serverList,
  },
  appContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: theme.colors.serverList,
  },
});
