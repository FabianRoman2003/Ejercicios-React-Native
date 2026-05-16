import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native';

export default function Ejercicio3() {
  const [cargando, setCargando] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Desafío 3: Feedback de Red</Text>
      <Text style={styles.subHeader}>(Simulación de Latencia)</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Estado: {cargando ? 'Descargando...' : 'Completado'}</Text>
        
        <View style={styles.imageWrapper}>
          {cargando && (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="large" color="#03dac6" />
              <Text style={{color: '#03dac6', marginTop: 10}}>Cargando bytes...</Text>
            </View>
          )}

          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=3000&q=80' }}
            style={styles.image}
            resizeMode="cover"
            onLoadStart={() => setCargando(true)}
            onLoadEnd={() => {
              // RETRASO SINTÉTICO: 3 segundos para que puedas ver el loader
              setTimeout(() => {
                setCargando(false);
              }, 3000);
            }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#121212',
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subHeader: {
    fontSize: 14,
    color: '#bb86fc',
    marginBottom: 40,
  },
  card: {
    backgroundColor: '#1e1e1e',
    borderRadius: 20,
    padding: 25,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333333',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e0e0e0',
    marginBottom: 20,
  },
  imageWrapper: {
    width: 300,
    height: 300,
    backgroundColor: '#2c2c2c',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#03dac6',
    overflow: 'hidden',
    position: 'relative',
  },
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
    zIndex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
});