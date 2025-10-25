import React, { useMemo, useState } from 'react';
import { View, Image, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { saveLastPhoto, clearLastPhoto } from '../storage/photoStorage';

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return `${d.toLocaleDateString()} ${d.toLocaleTimeString()}`;
  } catch {
    return iso;
  }
}

export default function PreviewScreen({ photo, onRetake, onSaved }) {
  const [saving, setSaving] = useState(false);
  const when = useMemo(() => formatDate(photo?.takenAt), [photo?.takenAt]);

  const handleSave = async () => {
    if (!photo?.uri) return;
    setSaving(true);
    try {
      const saved = await saveLastPhoto(photo.uri);
      onSaved?.(saved); // { uri, savedAt }
      Alert.alert('Guardado', 'La última foto fue guardada localmente.');
    } catch (e) {
      Alert.alert('Error', 'No se pudo guardar la foto.');
    } finally {
      setSaving(false);
    }
  };

  const handleClear = async () => {
    await clearLastPhoto();
    Alert.alert('Limpio', 'Se eliminó la última foto guardada.');
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: photo?.uri }} style={styles.image} />
      <View style={styles.metaBar}>
        <Text style={styles.meta}>Tomada: {when}</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.btn, styles.primary]} onPress={handleSave} disabled={saving}>
          <Text style={styles.btnText}>{saving ? 'Guardando…' : 'Guardar'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn]} onPress={onRetake}>
          <Text style={styles.btnText}>Retomar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.danger]} onPress={handleClear}>
          <Text style={styles.btnText}>Limpiar guardado</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  image: { flex: 1, resizeMode: 'contain' },
  metaBar: { backgroundColor: 'rgba(0,0,0,0.6)', padding: 10 },
  meta: { color: '#fff', textAlign: 'center' },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  btn: { flex: 1, padding: 12, borderRadius: 10, alignItems: 'center', backgroundColor: '#333' },
  primary: { backgroundColor: '#1e90ff' },
  danger: { backgroundColor: '#b00020' },
  btnText: { color: '#fff', fontWeight: '700' },
});
