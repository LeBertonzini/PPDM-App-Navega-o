import Button from '@/componentes/Button';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Card from '../componentes/Card';

export default function HomeScreen() {

  const router = useRouter();

  const handlePress = () => {
    console.log("Botão Pressionado!");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem Vindo ao App!</Text>

      <Text style={styles.subtitle}>
        Esta é a tela inicial do nosso aplicativo.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/details')}
      >
        <Text style={styles.buttonText}>Ir para Detalhes</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.push('/sobre')}
      >
        <Text style={styles.buttonText}>Ir para Sobre</Text>
      </TouchableOpacity>

      <Button title="Salvar" onPress={handlePress} color="#fab2ddff" />
      <Button title="Voltar" onPress={() => router.back()} color="#fab2ddff" />
      <Button title="Excluir" onPress={handlePress} color="#ff4c61ff" />

        <Card 
  title="Sobre o Projeto"
  description="Aplicativo desenvolvido para aprender navegação."
/>
    </View>




  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#facfe9ff',
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#585757ff',
  },

  subtitle: {
    fontSize: 18,
    fontWeight: '400',
    color: '#585757ff',
    marginTop: 8,
  },

  button: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#ff7ecbff',
    borderRadius: 10,
  },

  secondaryButton: {
    backgroundColor: '#fe9fd8ff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 15,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '500',
  },
});

