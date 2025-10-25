import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_URI = '@last_photo_uri';
const KEY_META = '@last_photo_meta';

export async function saveLastPhoto(uri) {
  const savedAt = new Date().toISOString();
  const meta = { uri, savedAt };
  await AsyncStorage.multiSet([
    [KEY_URI, uri],
    [KEY_META, JSON.stringify(meta)],
  ]);
  return meta; // { uri, savedAt }
}

export async function loadLastPhoto() {
  const [[, uri], [, metaStr]] = await AsyncStorage.multiGet([KEY_URI, KEY_META]);
  if (!uri) return null;
  try {
    const meta = metaStr ? JSON.parse(metaStr) : { uri, savedAt: null };
    return meta;
  } catch {
    return { uri, savedAt: null };
  }
}

export async function clearLastPhoto() {
  await AsyncStorage.multiRemove([KEY_URI, KEY_META]);
}
