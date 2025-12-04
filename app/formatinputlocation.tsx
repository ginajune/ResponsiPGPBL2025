// ...existing code...
import * as Location from 'expo-location';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase, push, ref } from "firebase/database";
// ...existing code...

const App = () => {
 const [name, setName] = useState('');
 const [location, setLocation] = useState('');
 const [accuration, setAccuration] = useState('');

 // Get current location
 const getCoordinates = async () => {
   let { status } = await Location.requestForegroundPermissionsAsync();
   if (status !== 'granted') {
     Alert.alert('Permission to access location was denied');
     return;
   }

   // ganti nama variable lokal supaya tidak shadow state 'location'
   let loc = await Location.getCurrentPositionAsync({});
   const coords = loc.coords.latitude + ',' + loc.coords.longitude;
   setLocation(coords);

   const accuracy = loc.coords.accuracy;
   setAccuration(accuracy + ' m');
 };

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

 const app = initializeApp(firebaseConfig);
 const db = getDatabase(app);

 function createOneButtonAlert() {
   Alert.alert("Sukses", "Berhasil menyimpan data", [{ text: "OK" }]);
 }

 return (
   <SafeAreaProvider style={{ backgroundColor: 'white' }}>
     <SafeAreaView>
       <Stack.Screen options={{ title: 'Form Input Location' }} />
       <Text style={styles.inputTitle}>Nama</Text>
       <TextInput
         style={styles.input}
         placeholder='Isikan nama objek'
         value={name}
         onChangeText={setName}
       />
       <Text style={styles.inputTitle}>Koordinat</Text>
       <TextInput
         style={styles.input}
         placeholder="Isikan koordinat (contoh: -6.200000,106.816666)"
         value={location}
         onChangeText={setLocation}
       />
       <Text style={styles.inputTitle}>Accuration</Text>
       <TextInput
         style={styles.input}
         placeholder="Isikan accuration (contoh: 5 meter)"
         value={accuration}
         onChangeText={setAccuration}
       />
       <View style={styles.button}>
         <Button
           title="Get Current Location"
           onPress={getCoordinates}
         />
       </View>
       <View style={styles.button}>
         <Button
           title="Save"
           onPress={() => {
            const locationsRef = ref(db, 'points/');
            push(locationsRef, {
                name: name,
                coordinates: location,
                accuration: accuration,
            }).then(() => {
                createOneButtonAlert();
                console.log("Berhasil menyimpan data ", locationsRef.key);
                
                // clear form
                setName('');
                setLocation('');
                setAccuration('');
            }).catch((e) => {
                console.error("Error adding document: ", e);
                Alert.alert("Error", "Gagal menyimpan data");
            });
        }}

         />
       </View>
     </SafeAreaView>
   </SafeAreaProvider>
 );
};
// ...existing code...

const styles = StyleSheet.create({
 input: {
   height: 40,
   margin: 12,
   borderWidth: 1,
   padding: 10,
   borderRadius: 5,
 },
 inputTitle: {
   marginLeft: 12,
   marginTop: 12,
   fontSize: 16,
   fontWeight: '600',
 },
 button: {
   margin: 12,
 }
});
// ...existing code...

export default App;