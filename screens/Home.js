import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, Button, ScrollView } from 'react-native';

const CATEGORIAS = [
  {
    id: '1',
    nome: 'Lanches',
    imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: '2',
    nome: 'Bebidas',
    imagem: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=300&auto=format&fit=crop'
  },
  {
    id: '3',
    nome: 'Sobremesas',
    imagem: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=300&auto=format&fit=crop'
  }
];

export default function HomeScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('Products', { 
        categoriaId: item.id, 
        categoriaNome: item.nome 
      })}
    >
      <Image source={{ uri: item.imagem }} style={styles.image} />
      <Text style={styles.cardTitle}>{item.nome}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <Text style={styles.title}>O que vamos pedir hoje?</Text>
      
      <FlatList
        data={CATEGORIAS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
      />

      <View style={styles.buttonsContainer}>
        <View style={styles.buttonWrapper}>
          <Button 
            title="Ver Carrinho" 
            color="green" 
            onPress={() => navigation.navigate('Cart')} 
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button 
            title="Ver Restaurantes" 
            color="blue" 
            onPress={() => navigation.navigate('Map')} 
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button 
            title="Meus Pedidos" 
            color="gray" 
            onPress={() => navigation.navigate('Orders')} 
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button 
            title="Meu Perfil" 
            color="gray" 
            onPress={() => navigation.navigate('Profile')} 
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button 
            title="Configurações" 
            color="black" 
            onPress={() => navigation.navigate('Settings')} 
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'whitesmoke',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 20,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 150,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    padding: 15,
    textAlign: 'center',
  },
  buttonsContainer: {
    marginTop: 10,
  },
  buttonWrapper: {
    marginBottom: 10,
  },
});