import { StyleSheet, Text, TouchableOpacity } from "react-native";

type ButtonProps = {
    title: string;
    onPress: () => void;
    color?: string;
}

export default function Button({ 
    title = "Salvar",
     onPress,
      color = "#ff82cdff" }:
       ButtonProps) {
    return (
         <TouchableOpacity style={[styles.button, { backgroundColor: color }]} onPress={onPress}>
            <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
    )

    
}

const styles = StyleSheet.create({
button: {
backgroundColor: "#f883c9ff",
marginTop: 20,
paddingVertical: 12,
paddingHorizontal: 24,
borderRadius: 10,
},

buttonText: {  
 color: '#fff',
fontSize: 18,
fontWeight: '500',
},
})
 