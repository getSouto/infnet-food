import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';

const PRODUTOS = [
  { 
    id: '101', 
    categoriaId: '1', 
    nome: 'X-Burguer Tradicional', 
    preco: '25.00', 
    imagem: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=300' 
  },
  { 
    id: '102', 
    categoriaId: '1', 
    nome: 'Batata Frita', 
    preco: '15.00', 
    imagem: 'https://images.pexels.com/photos/115740/pexels-photo-115740.jpeg?auto=compress&cs=tinysrgb&w=300' 
  },
  { 
    id: '201', 
    categoriaId: '2', 
    nome: 'Refrigerante Cola', 
    preco: '8.00', 
    imagem: 'https://images.pexels.com/photos/2775860/pexels-photo-2775860.jpeg?auto=compress&cs=tinysrgb&w=300' 
  },
  { 
    id: '301', 
    categoriaId: '3', 
    nome: 'Pudim de Leite', 
    preco: '12.00', 
    imagem: 'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=300' 
  }
];

export default function ProductsScreen({ route, navigation }) {
  const { categoriaId } = route.params;

  const produtosFiltrados = PRODUTOS.filter(
    (produto) => produto.categoriaId === categoriaId
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('ProductDetails', { produto: item })}
    >
      <Image source={{ uri: item.imagem }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.nome}</Text>
        <Text style={styles.price}>R$ {item.preco}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'whitesmoke',
    padding: 15,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 15,
    overflow: 'hidden',
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
  },
  info: {
    padding: 15,
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  price: {
    fontSize: 16,
    color: 'green',
    marginTop: 5,
  },
});