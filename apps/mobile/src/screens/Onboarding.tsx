import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function Onboarding({ navigation }: any) {
  const q = 'What feels most urgent to you right now?';
  const options = ['Career', 'Study', 'Money', 'Health'];

  function submit(ans: string) {
    navigation.replace('Home', { profileType: ans });
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#0b1020' }}>
      <Text style={{ fontSize: 20, color: '#fff', marginBottom: 20 }}>{q}</Text>
      {options.map((o) => (
        <TouchableOpacity
          key={o}
          onPress={() => submit(o)}
          style={{ padding: 12, margin: 8, backgroundColor: '#111827', borderRadius: 8, width: '100%' }}
        >
          <Text style={{ color: '#fff', textAlign: 'center' }}>{o}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
