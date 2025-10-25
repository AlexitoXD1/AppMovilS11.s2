import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function LastSavedBanner({ lastSaved, onOpen, onDismiss }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tienes una foto guardada de: {new Date(lastSaved.savedAt).toLocaleString()}</Text>
      <View style={styles.row}>
        <TouchableOpacity style={[styles.btn, styles.primary]} onPress={onOpen}>
          <Text style={styles.btnText}>Ver última</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={onDismiss}>
          <Text style={styles.btnText}>Cerrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#222', padding: 10 },
  text: { color: '#fff', marginBottom: 6, textAlign: 'center' },
  row: { flexDirection: 'row', gap: 8, justifyContent: 'center' },
  btn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, backgroundColor: '#444' },
  primary: { backgroundColor: '#1e90ff' },
  btnText: { color: '#fff', fontWeight: '700' },
});
