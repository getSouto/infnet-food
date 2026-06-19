import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const PEDIDOS = [
  {
    id: '1',
    numero: '1024',
    data: '18/06/2026',
    total: '40.00',
    status: 'A caminho'
  },
  {
    id: '2',
    numero: '0982',
    data: '15/06/2026',
    total: '25.00',
    status: 'Entregue'
  }
];

export default function OrdersScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.orderId}>Pedido #{item.numero}</Text>
        <Text style={styles.statusText}>{item.status}</Text>
      </View>
      <Text style={styles.dateText}>Data: {item.data}</Text>
      <Text style={styles.totalText}>Total: R$ {item.total}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={PEDIDOS}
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
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'green',
  },
  dateText: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 5,
  },
  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
});