import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import CameraScreen from './components/CameraScreen';
import PreviewScreen from './components/PreviewScreen';
import LastSavedBanner from './components/LastSavedBanner';
import { loadLastPhoto } from './storage/photoStorage';

export default function App() {
  const [captured, setCaptured] = useState(null); // { uri, takenAt }
  const [lastSaved, setLastSaved] = useState(null); // { uri, savedAt }

  // Cargar la última foto guardada al iniciar
  useEffect(() => {
    (async () => {
      const data = await loadLastPhoto();
      if (data) setLastSaved(data);
    })();
  }, []);

  return (
    <View style={styles.container}>
      {captured ? (
        <PreviewScreen
          photo={captured}
          onRetake={() => setCaptured(null)}
          onSaved={(meta) => setLastSaved(meta)}
        />
      ) : (
        <>
          {lastSaved && (
            <LastSavedBanner
              lastSaved={lastSaved}
              onOpen={() => setCaptured({ uri: lastSaved.uri, takenAt: lastSaved.savedAt })}
              onDismiss={() => setLastSaved(null)}
            />
          )}
          <CameraScreen onCapture={(data) => setCaptured(data)} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
});