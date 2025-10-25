import React, { useRef, useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function CameraScreen({ onCapture }) {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();

  const [facing, setFacing] = useState('back');   // 'front' | 'back'
  const [torch, setTorch] = useState(false);      // linterna (flash continuo)

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>Necesitamos permiso para usar la cámara.</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Conceder permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    const result = await cameraRef.current.takePictureAsync({
      quality: 0.8,
      exif: true,
    });
    const takenAt = new Date().toISOString();
    onCapture({ uri: result?.uri, takenAt });
  };

  const toggleFacing = () => setFacing((prev) => (prev === 'back' ? 'front' : 'back'));
  const toggleTorch = () => setTorch((prev) => !prev);

  return (
    <CameraView
      style={styles.camera}
      ref={cameraRef}
      facing={facing}
      enableTorch={torch}
    >
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.smallBtn} onPress={toggleFacing}>
          <Text style={styles.smallText}>{facing === 'back' ? '↔ Frontal' : '↔ Trasera'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.smallBtn} onPress={toggleTorch}>
          <Text style={styles.smallText}>{torch ? '⚡ Torch ON' : '⚡ Torch OFF'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.button} onPress={takePhoto}>
          <Text style={styles.buttonText}>Capturar</Text>
        </TouchableOpacity>
      </View>
    </CameraView>
  );
}

const styles = StyleSheet.create({
  camera: { flex: 1, justifyContent: 'space-between' },
  topBar: {
    marginTop: 42,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  bottomBar: {
    backgroundColor: 'rgba(0,0,0,0.55)',
    padding: 16,
    alignItems: 'center',
  },
  button: { backgroundColor: '#1e90ff', padding: 14, borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: '700' },
  smallBtn: { backgroundColor: 'rgba(0,0,0,0.5)', padding: 8, borderRadius: 8 },
  smallText: { color: '#fff', fontWeight: '600' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#000' },
  info: { color: '#fff', marginBottom: 12, textAlign: 'center' },
});
