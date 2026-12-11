import { View, Text, TouchableOpacity, Alert, StyleSheet, SafeAreaView } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        
        {/* Título de la pantalla */}
        <Text style={styles.screenTitle}>Mi Agenda</Text>
        
        {/* Tu nombre (cámbialo por el tuyo real) */}
        <Text style={styles.userName}>Lionel MndzL10</Text>
        <View style={styles.divider} />

        {/* Botones de la agenda */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.buttonPrimary]} 
            onPress={() => Alert.alert('Clases', 'Tienes 3 clases programadas para hoy.')}
          >
            <Text style={styles.buttonText}>Clases</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.buttonSecondary]} 
            onPress={() => Alert.alert('Actividades', 'Recuerda entregar el proyecto de React Native.')}
          >
            <Text style={styles.buttonText}>Actividades</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.buttonTertiary]} 
            onPress={() => Alert.alert('Recordatorios', 'Reunión de equipo a las 15:00 hrs.')}
          >
            <Text style={styles.buttonText}>Recordatorios</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#833AB4', // Morado IG
    marginBottom: 5,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#262626',
    marginBottom: 15,
  },
  divider: {
    width: '80%',
    height: 1,
    backgroundColor: '#DBDBDB',
    marginBottom: 30,
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
  },
  button: {
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonPrimary: {
    backgroundColor: '#E1306C', // Rosa/Magenta IG
  },
  buttonSecondary: {
    backgroundColor: '#F56040', // Naranja IG
  },
  buttonTertiary: {
    backgroundColor: '#405DE6', // Azul IG
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});