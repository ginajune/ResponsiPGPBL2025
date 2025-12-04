import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { FlatList, Linking, StyleSheet, TouchableOpacity } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function ExploreCoffee() {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [coffeeShops, setCoffeeShops] = useState([]);

  const dummyCafes = [
    { id: '1', name: 'Kopi Kenangan', distance: '0.8 km' },
    { id: '2', name: 'Janji Jiwa', distance: '1.5 km' },
    { id: '3', name: 'Starbucks', distance: '2.1 km' },
    { id: '4', name: 'Tuku Coffee', distance: '2.7 km' },
  ];

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Izin lokasi tidak diberikan');
        return;
      }

      console.log("🔄 Memulai tracking lokasi realtime ...");

      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.BestForNavigation,
          timeInterval: 1500, // 1,5 detik
          distanceInterval: 0.5, // Update jika bergerak 0.5 meter
        },
        (loc) => {
          console.log("📍 Lokasi terbaru:", loc.coords.latitude, loc.coords.longitude);
          setLocation(loc);
        }
      );

      return () => subscription && subscription.remove();
    })();

    setCoffeeShops(dummyCafes);
  }, []);

  const openGoogleMaps = (query: string) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    Linking.openURL(url);
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#E6D2B5', dark: '#3A2F28' }}
      headerImage={
        <IconSymbol
          size={300}
          color="#A27B5C"
          name="cup.and.saucer.fill"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ fontFamily: Fonts.rounded }}>
          Coffee Shop Terdekat
        </ThemedText>
      </ThemedView>

      <ThemedText>
        Temukan tempat ngopi terbaik di sekitar Anda ☕
      </ThemedText>

      <Collapsible title="Lokasi Anda (Realtime)">
        {errorMsg ? (
          <ThemedText>{errorMsg}</ThemedText>
        ) : location ? (
          <ThemedText>
            Latitude: {location.coords.latitude.toFixed(6)}{"\n"}
            Longitude: {location.coords.longitude.toFixed(6)}{"\n"}
            (Lokasi diperbarui otomatis)
          </ThemedText>
        ) : (
          <ThemedText>Mencari lokasi...</ThemedText>
        )}
      </Collapsible>

      <Collapsible title="Daftar Coffee Shop Terdekat">
        <FlatList
          data={coffeeShops}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ThemedView style={styles.card}>
              <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
              <ThemedText>Jarak: {item.distance}</ThemedText>

              <TouchableOpacity
                style={styles.button}
                onPress={() => openGoogleMaps(item.name)}
              >
                <ThemedText type="defaultSemiBold" style={styles.buttonText}>
                  Arahkan ke Google Maps
                </ThemedText>
              </TouchableOpacity>
            </ThemedView>
          )}
        />
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    bottom: -70,
    left: -20,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  card: {
    padding: 14,
    borderWidth: 1,
    borderRadius: 10,
    marginVertical: 8,
    borderColor: '#C9B29C',
  },
  button: {
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#A27B5C',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 14,
  },
});
