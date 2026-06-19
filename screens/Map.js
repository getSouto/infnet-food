import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

const RESTAURANTES = [
  { id: '1', nome: 'Gourmet do Centro', endereco: 'Rua da Assembleia, 10', latitude: -22.9035, longitude: -43.1770 },
  { id: '2', nome: 'Sabor Carioca', endereco: 'Avenida Rio Branco, 156', latitude: -22.9045, longitude: -43.1760 },
  { id: '3', nome: 'Churrascaria Central', endereco: 'Rua Sete de Setembro, 40', latitude: -22.9055, longitude: -43.1775 },
  { id: '4', nome: 'Cantina Don Belmiro', endereco: 'Rua do Ouvidor, 85', latitude: -22.9025, longitude: -43.1780 },
  { id: '5', nome: 'Esquina do Temaki', endereco: 'Praça XV de Novembro, 20', latitude: -22.9015, longitude: -43.1755 },
  { id: '6', nome: 'Salada & Cia', endereco: 'Rua Uruguainana, 120', latitude: -22.9040, longitude: -43.1790 },
  { id: '7', nome: 'Pizzaria Carioca', endereco: 'Avenida Pres. Vargas, 500', latitude: -22.9010, longitude: -43.1800 },
  { id: '8', nome: 'Boteco Tradicional', endereco: 'Rua Gonçalves Dias, 34', latitude: -22.9050, longitude: -43.1785 },
  { id: '9', nome: 'Café do Teatro', endereco: 'Praça Floriano, 19', latitude: -22.9090, longitude: -43.1765 },
  { id: '10', nome: 'Restaurante Sabor & Arte', endereco: 'Rua São José, 70', latitude: -22.9060, longitude: -43.1770 }
];

export default function MapScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('RestaurantDetails', { restaurante: item })}
    >
      <Text style={styles.restaurantName}>{item.nome}</Text>
      <Text style={styles.restaurantAddress}>{item.endereco}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -22.9050,
          longitude: -43.1770,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        }}
      >
        {RESTAURANTES.map((restaurante) => (
          <Marker
            key={restaurante.id}
            coordinate={{ 
              latitude: restaurante.latitude, 
              longitude: restaurante.longitude 
            }}
            title={restaurante.nome}
            description={restaurante.endereco}
          />
        ))}
      </MapView>
      
      <Text style={styles.subtitle}>Restaurantes Disponíveis</Text>

      <FlatList
        data={RESTAURANTES}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'whitesmoke',
  },
  map: {
    width: '100%',
    height: 250,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    padding: 15,
  },
  listContainer: {
    paddingHorizontal: 15,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  restaurantAddress: {
    fontSize: 14,
    color: 'gray',
    marginTop: 5,
  },
});