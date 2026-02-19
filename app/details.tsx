import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function details() {
    const router = useRouter();
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tela de Detalhes</Text>
            <View style={styles.imageContainer}>
  <Image
    source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNtDbWQdDOXKNxAakD97Wo1Ull7n15Mhi11A&s' }}
    style={styles.image}
  />

  <Image
    source={{ uri: 'https://cdn0.peritoanimal.com.br/pt/posts/3/6/1/socializar_um_filhote_de_cachorro_corretamente_20163_600.jpg' }}
    style={styles.image}
  />
</View>

            <Text style={styles.description}>Detalhes da tela</Text>

            <TouchableOpacity style={styles.button} onPress={() => router.back()}>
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
  padding: 16,
  backgroundColor: '#facfe9ff',  
  
 },
 title: {
    fontSize: 28,
    fontWeight: 700,
    color: '#585757ff',
 },

subtitle: {
    fontSize: 18,
    fontWeight: 400,
    color: '#585757ff',
     marginTop: 8,
    
},
button: {
    marginTop: 20,
    paddingVertical: 12,  
    paddingHorizontal: 24,
    backgroundColor: '#ff7ecbff',
    borderRadius: 8,
}, 
buttonText: {  
    color: '#fff',
    fontSize: 18,
    fontWeight: 500,
},

image: {
    width: 200,
    height: 200,
},

description : {
    fontSize: 16,
    color: '#585757ff',
    marginTop: 12,
},

imageContainer: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  width: '100%',
  marginBottom: 20,
},


});