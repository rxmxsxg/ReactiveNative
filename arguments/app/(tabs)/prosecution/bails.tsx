import React from 'react';
import { View, Text, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

const labels = [
    
    'bails 1',
    'bails 2',
];

export default function BailsScreen() {
    const router = useRouter();

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={{ flex: 1, padding: 24 }}>
                <Text style={{ fontWeight: 'bold', fontSize: 24, textAlign: 'center', marginBottom: 24 }}>
                    Bails Head Notes
                </Text>
                <FlatList
                    data={labels}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={{
                                backgroundColor: '#007AFF',
                                padding: 12,
                                borderRadius: 8,
                                marginBottom: 16,
                            }}
                            // onPress={() => router.push(`/bails`)}
                        >
                            <Text style={{ color: '#fff', fontSize: 18, textAlign: 'center' }}>{item}</Text>
                        </TouchableOpacity>
                    )}
                />
            </View>
        </SafeAreaView>
    );
}