import React, { useContext } from 'react';
import { View, Text, Image, StyleSheet, Button } from 'react-native';
import { AuthContext } from '../AuthContext';

export default function ProfileScreen() {
  const { usuarioLogado, logout } = useContext(AuthContext);

  const usuarioMock = {
    nome: 'Maria Luiza da Silva',
    foto: 'https://images.pexels.com/photos/1499327/pexels-photo-1499327.jpeg?auto=compress&cs=tinysrgb&w=300'
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Image source={{ uri: usuarioMock.foto }} style={styles.image} />
        <Text style={styles.name}>{usuarioMock.nome}</Text>
        <Text style={styles.email}>{usuarioLogado?.email}</Text>
        
        <View style={styles.logoutButton}>
          <Button 
            title="Sair" 
            color="red" 
            onPress={logout} 
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'whitesmoke',
    padding: 20,
    alignItems: 'center',
  },
  profileCard: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 10,
    alignItems: 'center',
    width: '100%',
    marginTop: 20,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 10,
    textAlign: 'center',
  },
  email: {
    fontSize: 16,
    color: 'gray',
  },
  logoutButton: {
    marginTop: 30,
    width: '100%',
  },
});