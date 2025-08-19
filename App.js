import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View , Image , ScrollView } from 'react-native';

const personagensNaruto = [
  { id: '1', nome: 'Naruto', cla: 'uzumaki', img: require('./assets/naruto.png') },
  { id: '2', nome: 'Sasuke', cla: 'uchiha',  img: require('./assets/sasuke.png') },
  { id: '3', nome: 'Sakura', cla: 'haruno', img: require('./assets/sakura.png') },
  { id: '4', nome: 'Gaara', cla: 'kazegake', img: require('./assets/gaara.png') },
  { id: '5', nome: 'shikamaru', cla: 'nara', img: require('./assets/shikamaru.png') },
];

export default function App() {
  return (
    <View style={styles.containerMain}>
      <View style={styles.containerHeader}>
        <Text  style={styles.textoPrincipal}>Personagens de Naruto</Text>
      </View>
      <FlatList
        data={personagensNaruto}
        renderItem={({ item }) => (
          <ScrollView>
            <View style={styles.card}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Image style={styles.imagem} source={item.img} />
              <Text style={styles.cla}>{item.cla}</Text>
            </View>
          </ScrollView>
        )}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  containerMain: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#ADD8E6'
  },
  containerHeader: {
    alignItems: 'center',
    marginBottom: 50,
    backgroundColor: 'orange',
    height: 80

  },
  textoPrincipal:{
    fontSize: 30,
    marginTop: 20,
    fontFamily: 'serif'


  },
  card: {
    alignItems: 'center',
    marginBottom: 40,
    
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    fontFamily: 'serif'
  },
  cla: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    fontFamily: 'serif'

  },
  imagem: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
});
