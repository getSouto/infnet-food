import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';

export default function RestaurantDetailsScreen({ route }) {
  const { restaurante } = route.params;
  
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

//Aqui eu não utilizei as imagens da API, porque por algum motivo não estava exibindo
  useEffect(() => {
    fetch('https://free-food-menus-api-two.vercel.app/best-foods')
      .then((response) => response.json())
      .then((data) => {
        const pratosTratados = data.slice(0, 3).map((item, index) => {
          const imagensSeguras = [
            'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=300',
            'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=300',
            'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=300'
          ];
          
          return {
            ...item,
            imgCorrigida: imagensSeguras[index]
          };
        });
        
        setMenuItems(pratosTratados);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.headerCard}>
        <Text style={styles.title}>{restaurante.nome}</Text>
        <Text style={styles.address}>{restaurante.endereco}</Text>
      </View>

      <Text style={styles.sectionTitle}>Destaques do Cardápio</Text>

      {loading ? (
        <ActivityIndicator size="large" color="blue" style={styles.loader} />
      ) : menuItems.length > 0 ? (
        menuItems.map((item) => (
          <View key={item.id} style={styles.menuCard}>
            <Image source={{ uri: item.imgCorrigida }} style={styles.menuImage} />
            <View style={styles.menuInfo}>
              <Text style={styles.menuName}>{item.name}</Text>
              <Text style={styles.menuDescription}>{item.dsc}</Text>
              <Text style={styles.menuPrice}>R$ {item.price}</Text>
            </View>
          </View>
        ))
      ) : (
        <Text style={styles.errorText}>Erro ao carregar o cardápio.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'whitesmoke',
  },
  scrollContent: {
    padding: 15,
    paddingBottom: 40,
  },
  headerCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'black',
  },
  address: {
    fontSize: 14,
    color: 'gray',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 15,
  },
  menuCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 15,
  },
  menuImage: {
    width: '100%',
    height: 180,
  },
  menuInfo: {
    padding: 15,
  },
  menuName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  menuDescription: {
    fontSize: 14,
    color: 'gray',
    marginVertical: 5,
  },
  menuPrice: {
    fontSize: 16,
    color: 'green',
    fontWeight: 'bold',
  },
  loader: {
    marginTop: 30,
  },
  errorText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});