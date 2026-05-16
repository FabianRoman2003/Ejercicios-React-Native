import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, StatusBar, View, Text, TouchableOpacity, ScrollView } from 'react-native';

// Importamos los tres ejercicios
import Ejercicio1 from '../ejercicios/Ejercicio1';
import Ejercicio2 from '../ejercicios/Ejercicio2';
import Ejercicio3 from '../ejercicios/Ejercicio3';

export default function Index() {
  // Estado para controlar qué ejercicio se muestra (1, 2 o 3)
  // Por defecto iniciamos en el 1
  const [ejercicioVisible, setEjercicioVisible] = useState(1);

  // Función para renderizar el componente seleccionado
  const renderizarEjercicio = () => {
    switch (ejercicioVisible) {
      case 1: return <Ejercicio1 />;
      case 2: return <Ejercicio2 />;
      case 3: return <Ejercicio3 />;
      default: return <Ejercicio1 />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* PANEL DE CONTROL / NAVEGACIÓN */}
      <View style={styles.navBar}>
        <Text style={styles.navTitle}>LABORATORIO REACT NATIVE</Text>
        <View style={styles.buttonContainer}>
          
          <TouchableOpacity 
            style={[styles.navButton, ejercicioVisible === 1 && styles.activeButton]} 
            onPress={() => setEjercicioVisible(1)}
          >
            <Text style={styles.navButtonText}>Desafío 1</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.navButton, ejercicioVisible === 2 && styles.activeButton]} 
            onPress={() => setEjercicioVisible(2)}
          >
            <Text style={styles.navButtonText}>Desafío 2</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.navButton, ejercicioVisible === 3 && styles.activeButton]} 
            onPress={() => setEjercicioVisible(3)}
          >
            <Text style={styles.navButtonText}>Desafío 3</Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* ÁREA DE CONTENIDO DINÁMICO */}
      <View style={styles.content}>
        {renderizarEjercicio()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  navBar: {
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: '#1e1e1e',
    borderBottomWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
  },
  navTitle: {
    color: '#03dac6',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 15,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 10,
  },
  navButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    backgroundColor: '#2c2c2c',
    borderWidth: 1,
    borderColor: '#444',
  },
  activeButton: {
    backgroundColor: '#bb86fc', // Color morado cuando está seleccionado
    borderColor: '#bb86fc',
  },
  navButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  content: {
    flex: 1, // Ocupa el resto de la pantalla
  },
});