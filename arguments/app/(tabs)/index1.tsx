// filepath: c:\Users\Swath\ReactiveNative\arguments\app\(tabs)\index.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

const prosecutionJudgements = [
  'Judgement 1 for Prosecution',
  'Judgement 2 for Prosecution',
];

const defenceJudgements = [
  'Judgement 1 for Defence',
  'Judgement 2 for Defence',
];

export default function HomeScreen() {
  const [selected, setSelected] = useState<'prosecution' | 'defence' | null>(null);
  const router = useRouter();

  const renderJudgements = () => {
    const data =
      selected === 'prosecution'
        ? prosecutionJudgements
        : selected === 'defence'
          ? defenceJudgements
          : [];
    return (
      <FlatList
        data={data}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Text style={{ margin: 8, fontSize: 16 }}>{item}</Text>
        )}
      />
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, padding: 0 }}>
        <Text style={{
          paddingTop: 12,
          paddingBottom: 12,
          fontWeight: 'bold',
          backgroundColor: '#e0e0e0', // light gray or any color you prefer
          marginBottom: 24,
          textAlign: 'center',
        }}>
          Judgements
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            padding: 12,
            borderRadius: 8,
            marginBottom: 16,
          }}
          onPress={() => router.push('/prosecution')}
        >
          <Text style={{ color: '#fff', fontSize: 18, textAlign: 'center' }}>Prosecution</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            padding: 12,
            borderRadius: 8,
            marginBottom: 16,
          }}
          onPress={() => router.push('/defence')}
        >
          <Text style={{ color: '#fff', fontSize: 18, textAlign: 'center' }}>Defence</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}