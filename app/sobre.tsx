import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function Sobre() {
  const router = useRouter();


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre o App</Text>

      <Text style={styles.text}>
        Este aplicativo foi desenvolvido na aula de PPDM
        para aprender navegação no React Native.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>

    

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#facfe9ff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#ff7ecbff',
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
  },
});
