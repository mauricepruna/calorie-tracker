import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { loadProfile } from './src/storage/profile';
import ProfileSetupScreen from './src/screens/ProfileSetupScreen';
import HomeScreen from './src/screens/HomeScreen';
import LogFoodScreen from './src/screens/LogFoodScreen';

// Simple screen stack: 'home' | 'logFood' | 'setup'
export default function App() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState('home');
  const homeRef = useRef(null);

  useEffect(() => {
    loadProfile().then((p) => {
      setProfile(p);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  if (!profile || screen === 'setup') {
    return (
      <SafeAreaProvider>
        <ProfileSetupScreen
          onComplete={(p) => {
            setProfile(p);
            setScreen('home');
          }}
        />
      </SafeAreaProvider>
    );
  }

  if (screen === 'logFood') {
    return (
      <SafeAreaProvider>
        <LogFoodScreen
          onSaved={() => {
            setScreen('home');
            // Trigger a refresh on HomeScreen after returning
            setTimeout(() => HomeScreen.refresh?.(), 100);
          }}
          onCancel={() => setScreen('home')}
        />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <HomeScreen
        profile={profile}
        onEditGoal={() => setScreen('setup')}
        onLogFood={() => setScreen('logFood')}
      />
    </SafeAreaProvider>
  );
}
