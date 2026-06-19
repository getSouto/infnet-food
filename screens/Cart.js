import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import { CartContext } from '../CartContext';

export default function CartScreen({ navigation }) {
  const { cartItems } = useContext(CartContext);

  const calcularTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (parseFloat(item.preco) * item.quantidade);
    }, 0).toFixed(2);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.nome} (x{item.quantidade})</Text>
      <Text style={styles.price}>
        R$ {(parseFloat(item.preco) * item.quantidade).toFixed(2)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Seu carrinho está vazio.</Text>
        }
      />
      
      {cartItems.length > 0 && (
        <View style={styles.checkoutContainer}>
          <Text style={styles.totalText}>Total: R$ {calcularTotal()}</Text>
          <View style={styles.buttonWrapper}>
            <Button 
              title="Ir para o Checkout" 
              color="blue" 
              onPress={() => navigation.navigate('Checkout')} 
            />
          </View>
        </View>
      )}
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
    padding: 15,
    marginBottom: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  price: {
    fontSize: 16,
    color: 'green',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    color: 'black',
    marginTop: 20,
  },
  checkoutContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 15,
  },
  buttonWrapper: {
    width: '100%',
  },
});