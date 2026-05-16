import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function Ejercicio1() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Título con margen superior para que no choque con la cámara del Pixel */}
      <Text style={styles.headerTitle}>Desafío 1: Ajuste Visual</Text>
      <Text style={styles.subHeader}>(React Native - resizeMode)</Text>

      {/* 1. MODO CONTAIN */}
      <View style={styles.card}>
        <Text style={styles.label}>1. resizeMode="contain"</Text>
        <View style={styles.box200x200}>
          <Image 
            source={require('../../assets/yamal.png')} 
            style={[styles.image, { resizeMode: 'contain' }]} 
          />
        </View>
        <Text style={styles.description}>
          Escala la imagen sin deformarla hasta que quepa entera. Deja espacios vacíos en el fondo si la proporción no es exacta.
        </Text>
      </View>

      {/* 2. MODO COVER */}
      <View style={styles.card}>
        <Text style={styles.label}>2. resizeMode="cover"</Text>
        <View style={styles.box200x200}>
          <Image 
            source={require('../../assets/yamal.png')} 
            style={[styles.image, { resizeMode: 'cover' }]} 
          />
        </View>
        <Text style={styles.description}>
          Escala la imagen para llenar el contenedor al 100% sin deformar. Las partes que sobran se recortan y quedan ocultas.
        </Text>
      </View>

      {/* 3. MODO STRETCH (Equivalente a Fill) */}
      <View style={styles.card}>
        <Text style={styles.label}>3. resizeMode="stretch"</Text>
        <View style={styles.box200x200}>
          <Image 
            source={require('../../assets/yamal.png')} 
            style={[styles.image, { resizeMode: 'stretch' }]} 
          />
        </View>
        <Text style={styles.description}>
          Fuerza a la imagen a estirarse para tocar todos los bordes. No recorta ni deja vacíos, pero deforma la imagen.
        </Text>
      </View>
    </ScrollView>
  );
}

// ESTILOS: Modo Oscuro (Diferente a Flutter)
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: 60, // Margen crítico para evitar el notch de la cámara
    paddingBottom: 40,
    backgroundColor: '#121212', // Fondo general oscuro
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 14,
    color: '#03dac6', // Verde neón estilo tech
    marginBottom: 30,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#1e1e1e', // Fondo de tarjeta gris oscuro
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    width: '90%', // Ocupa el 90% del ancho de la pantalla
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333333',
    elevation: 5, // Sombra nativa en Android
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#bb86fc', // Morado neón para los títulos
    marginBottom: 15,
  },
  box200x200: {
    width: 200,
    height: 200,
    backgroundColor: '#2c2c2c', // Fondo para notar los vacíos del "contain"
    borderWidth: 2,
    borderColor: '#03dac6', // Borde verde para marcar el límite de la caja
    overflow: 'hidden',
    borderRadius: 10,
    marginBottom: 15,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  description: {
    color: '#b3b3b3', // Texto gris claro para que no canse la vista
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});