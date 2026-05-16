import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

export default function Ejercicio2() {
  // 1. VARIABLE DE ESTADO
  // 'true' = Imagen Local | 'false' = Imagen de Internet
  const [mostrarLocal, setMostrarLocal] = useState(true);

  // 2. FUNCIÓN DISPARADORA
  // Invierte el valor matemático actual usando el despachador de estado
  const conmutarImagen = () => {
    setMostrarLocal(!mostrarLocal);
  };

  // 3. LA PISTA APLICADA: Lógica if-else para definir qué imagen renderizar
  let imagenActual;

  if (mostrarLocal) {
    // Opción A: Imagen desde los assets locales (Lamine Yamal)
    imagenActual = (
      <Image
        source={require('../../assets/yamal.png')}
        style={styles.image}
        resizeMode="cover"
      />
    );
  } else {
    // Opción B: Imagen desde internet (Búho de la documentación)
    imagenActual = (
      <Image
        source={{ uri: 'https://flutter.github.io/assets-for-api-docs/assets/widgets/owl.jpg' }}
        style={styles.image}
        resizeMode="cover"
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Desafío 2: Toggle</Text>
      <Text style={styles.subHeader}>(Intercambio de Imágenes)</Text>

      <View style={styles.card}>
        {/* Contenedor visual estricto para la imagen */}
        <View style={styles.imageWrapper}>
          {imagenActual}
        </View>

        {/* Botón táctil nativo */}
        <TouchableOpacity style={styles.button} onPress={conmutarImagen}>
          <Text style={styles.buttonText}>
            {mostrarLocal ? 'Cambiar a Imagen Web' : 'Volver a Imagen Local'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ESTILOS: Manteniendo el "Dark Mode"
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
    color: '#03dac6',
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
    elevation: 8,
  },
  imageWrapper: {
    width: 250,
    height: 250,
    backgroundColor: '#2c2c2c',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#bb86fc', // Borde morado para resaltar
    overflow: 'hidden',
    marginBottom: 30,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  button: {
    backgroundColor: '#bb86fc',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 10,
    width: '100%',
  },
  buttonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});