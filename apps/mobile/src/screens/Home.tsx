import React from 'react';
import { View, Text } from 'react-native';

export default function Home({ route }: any) {
  const profile = route?.params?.profileType ?? 'Visionary';

  return (
    <View style={{ flex: 1, backgroundColor: '#0b1020', padding: 20 }}>
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>Welcome — {profile}</Text>
      <View style={{ marginTop: 12, padding: 16, backgroundColor: '#0f172a', borderRadius: 12 }}>
        <Text style={{ color: '#9ca3af' }}>Today’s Mission</Text>
        <Text style={{ color: '#fff', marginTop: 8 }}>Complete a 20-minute focused session</Text>
      </View>
    </View>
  );
}
