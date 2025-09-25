import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { Image } from 'expo-image';

export default function App() {
  const meuNome = "Arthur Beck Brasiliense";

  return (
    <View style={styles.container}>
      <Text style = {styles.title}>3° Bimestre</Text>
      <Text style = {styles.title}>3°A</Text>
      <Text style = {styles.title}>Prova</Text>
      <TextInput style = {styles.input}
        value={meuNome}
        editable={false}/>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2c3e50',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ecf0f1',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    maxWidth: 300,
    height: 50,
    borderColor: '#3498db',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontWeight: 'bold',
    textAlign: 'center'
  }
});
