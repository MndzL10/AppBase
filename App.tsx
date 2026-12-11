import { View, Text, TouchableOpacity, Alert, StyleSheet, SafeAreaView } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Encabezado con el nombre de la institución */}
        <Text style={styles.institutionName}>Universidad Tecnológica</Text>
        
        {/* Mensaje de bienvenida */}
        <Text style={styles.welcomeMessage}>¡Bienvenido al Portal del Estudiante!</Text>
        <Text style={styles.subtitle}>Selecciona una opción para continuar</Text>

        {/* Botones con la paleta de Instagram */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.buttonPrimary]} 
            onPress={() => Alert.alert('Oferta Académica', 'Explora nuestras carreras y programas disponibles.')}
          >
            <Text style={styles.buttonText}>Oferta Académica</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.buttonSecondary]} 
            onPress={() => Alert.alert('Horarios', 'Consulta los horarios de clases y exámenes del semestre.')}
          >
            <Text style={styles.buttonText}>Horarios</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.buttonTertiary]} 
            onPress={() => Alert.alert('Contacto', 'Comunícate con nosotros: info@universidad.edu')}
          >
            <Text style={styles.buttonText}>Contacto</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA', // Fondo gris muy claro estilo IG
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  institutionName: {
    fontSize: 28,
    fontWeight: 'bold',
    // Color morado característico de Instagram
    color: '#833AB4', 
    marginBottom: 10,
    textAlign: 'center',
  },
  welcomeMessage: {
    fontSize: 18,
    fontWeight: '600',
    color: '#262626', // Texto oscuro de IG
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#8E8E8E', // Gris secundario de IG
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    gap: 15, // Espacio entre botones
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
    elevation: 3, // Sombra para Android
  },
  buttonPrimary: {
    backgroundColor: '#E1306C', // Rosa/Magenta de Instagram
  },
  buttonSecondary: {
    backgroundColor: '#F56040', // Naranja de Instagram
  },
  buttonTertiary: {
    backgroundColor: '#405DE6', // Azul de Instagram
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});