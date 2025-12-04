import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { initializeApp } from 'firebase/app';
import { getDatabase, onValue, ref, remove } from 'firebase/database';
import React, { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Linking,
    RefreshControl,
    SectionList,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';

// ---------------------------
// TYPES
// ---------------------------
interface PointItem {
  id: string;
  name: string;
  coordinates: string;
}

interface SectionData {
  title: string;
  data: PointItem[];
}

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBdGhBjuJVRGYlAaftc_vyN4OqUqxjKfAU",
  authDomain: "reactnative-2025-29b69.firebaseapp.com",
  databaseURL: "https://reactnative-2025-29b69-default-rtdb.firebaseio.com",
  projectId: "reactnative-2025-29b69",
  storageBucket: "reactnative-2025-29b69.firebasestorage.app",
  messagingSenderId: "854330724563",
  appId: "1:854330724563:web:611840147ff0eec2558426",
  measurementId: "G-DYXP61PHR0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export default function LokasiScreen() {
  const [sections, setSections] = useState<SectionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // ---------------------------
  // HANDLE LINK GOOGLE MAPS
  // ---------------------------
  const handlePress = (coordinates: string) => {
    const [latitude, longitude] = coordinates
      .split(',')
      .map((coord: string) => coord.trim());

    const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    Linking.openURL(url);
  };

  // ---------------------------
  // HANDLE DELETE DATA (ANDROID / iOS)
  // ---------------------------
  const handleDelete = (id: string) => {
    Alert.alert(
      "Hapus Lokasi",
      "Apakah Anda yakin ingin menghapus lokasi ini?",
      [
        {
          text: "Batal",
          style: "cancel"
        },
        {
          text: "Hapus",
          style: "destructive",
          onPress: () => {
            const pointRef = ref(db, `points/${id}`);
            remove(pointRef);
          }
        }
      ]
    );
  };

  // ---------------------------
  // LOAD DATA FIREBASE
  // ---------------------------
  useEffect(() => {
    const pointsRef = ref(db, 'points/');

    const unsubscribe = onValue(pointsRef, snapshot => {
      const data = snapshot.val();

      if (data) {
        const pointsArray: PointItem[] = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));

        setSections([
          {
            title: 'Lokasi Tersimpan',
            data: pointsArray
          }
        ]);
      } else {
        setSections([]);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // ---------------------------
  // REFRESH
  // ---------------------------
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="large" />
      </ThemedView>
    );
  }

  return (
    <View style={styles.container}>
      {sections.length > 0 ? (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.itemRow}>
              <TouchableOpacity
                style={{ flex: 1 }}
                onPress={() => handlePress(item.coordinates)}
              >
                <View style={styles.item}>
                  <ThemedText style={styles.itemName}>{item.name}</ThemedText>
                  <ThemedText>{item.coordinates}</ThemedText>
                </View>
              </TouchableOpacity>

              {/* BUTTON DELETE */}
              <TouchableOpacity
                onPress={() => handleDelete(item.id)}
                style={styles.deleteButton}
              >
                <FontAwesome5 name="trash" size={24} color="red" />
              </TouchableOpacity>
            </View>
          )}
          renderSectionHeader={({ section }) => (
            <ThemedText style={styles.header}>{section.title}</ThemedText>
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      ) : (
        <ThemedView style={styles.container}>
          <ThemedText>Tidak ada data lokasi tersimpan.</ThemedText>
        </ThemedView>
      )}
    </View>
  );
}

// ---------------------------
// STYLES
// ---------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  item: {
    backgroundColor: '#a7dcffff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    backgroundColor: '#000000ff',
    color: '#ffffffff',
    padding: 16,
  },
  deleteButton: {
    padding: 5,
    marginRight: 16,
  },
});
