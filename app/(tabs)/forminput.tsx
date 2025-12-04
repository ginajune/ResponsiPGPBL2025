import { Stack } from 'expo-router';
import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FormInput() {
  const [text, setText] = React.useState('');
  const [number, setNumber] = React.useState('');

  return (
    <>
      {/* Header Bar */}
      <Stack.Screen options={{ title: 'Form Input' }} />

      <SafeAreaView style={styles.container}>
        <View>
          <TextInput
            style={styles.input}
            placeholder="Masukkan teks"
            value={text}
            onChangeText={setText}
          />

          <TextInput
            style={styles.input}
            placeholder="Masukkan angka"
            value={number}
            onChangeText={setNumber}
            keyboardType="numeric"
          />
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  input: {
    height: 50,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
});
