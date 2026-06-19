import React, { useState, useContext, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from 'react-native';
import * as Notifications from 'expo-notifications';
import { CartContext } from '../CartContext';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function CheckoutScreen({ navigation }) {
  const { cartItems, limparCarrinho } = useContext(CartContext);
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState('');
  const [pagamento, setPagamento] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(false);
  const [carregandoCep, setCarregandoCep] = useState(false);

  useEffect(() => {
    async function pedirPermissao() {
      try {
        const { status } = await Notifications.getPermissionsAsync();
        if (status !== 'granted') {
          await Notifications.requestPermissionsAsync();
        }
      } catch (error) {
        console.log(error);
      }
    }
    pedirPermissao();
  }, []);

  const buscarCep = (textoCep) => {
    setCep(textoCep);

    if (textoCep.length === 8) {
      setCarregandoCep(true);
      setErro('');

      fetch(`https://viacep.com.br/ws/${textoCep}/json/`)
        .then((response) => response.json())
        .then((data) => {
          if (data.erro) {
            setErro('CEP não encontrado.');
            setEndereco('');
          } else {
            const enderecoCompleto = `${data.logradouro}, ${data.bairro} - ${data.localidade}/${data.uf}`;
            setEndereco(enderecoCompleto);
          }
          setCarregandoCep(false);
        })
        .catch(() => {
          setErro('Erro ao buscar o CEP.');
          setCarregandoCep(false);
        });
    }
  };

  const calcularTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (parseFloat(item.preco) * item.quantidade);
    }, 0).toFixed(2);
  };

  const confirmarPedido = async () => {
    if (endereco === '' || pagamento === '' || cep === '') {
      setErro('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setErro('');
    setSucesso(true);

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "InfnetFood",
          body: "Seu pedido foi confirmado e já está sendo preparado!",
        },
        trigger: { seconds: 1 },
      });
    } catch (error) {
      console.log(error);
    }
    
    setTimeout(() => {
      limparCarrinho();
      navigation.navigate('Home');
    }, 2000);
  };

  if (sucesso) {
    return (
      <View style={styles.successContainer}>
        <Text style={styles.successText}>Pedido Confirmado!</Text>
        <Text style={styles.successSubtext}>Preparando seu lanche...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Revisão do Pedido</Text>

      <Text style={styles.totalText}>Total a Pagar: R$ {calcularTotal()}</Text>

      <View style={styles.form}>
        {erro !== '' && (
          <Text style={styles.errorText}>{erro}</Text>
        )}

        <TextInput
          style={styles.input}
          placeholder="Digite seu CEP (apenas números)"
          value={cep}
          onChangeText={buscarCep}
          keyboardType="numeric"
          maxLength={8}
        />

        {carregandoCep && (
          <ActivityIndicator size="small" color="blue" style={styles.loader} />
        )}

        <TextInput
          style={styles.input}
          placeholder="Endereço de Entrega Completo"
          value={endereco}
          onChangeText={setEndereco}
        />

        <TextInput
          style={styles.input}
          placeholder="Forma de Pagamento (ex: Cartão, Pix)"
          value={pagamento}
          onChangeText={setPagamento}
        />

        <View style={styles.buttonContainer}>
          <Button 
            title="Confirmar Pedido" 
            color="green" 
            onPress={confirmarPedido} 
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
  },
  successContainer: {
    flex: 1,
    backgroundColor: 'green',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 20,
    textAlign: 'center',
  },
  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'blue',
    marginBottom: 30,
    textAlign: 'center',
  },
  form: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
  },
  input: {
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 15,
    borderRadius: 5,
    backgroundColor: 'white',
  },
  errorText: {
    color: 'red',
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  buttonContainer: {
    marginTop: 10,
  },
  successText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  successSubtext: {
    fontSize: 18,
    color: 'whitesmoke',
  },
  loader: {
    marginBottom: 15,
  },
});