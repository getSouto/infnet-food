import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AuthProvider, AuthContext } from './AuthContext';
import { CartProvider } from './CartContext';

import LoginScreen from './screens/Login';
import HomeScreen from './screens/Home';
import ProductsScreen from './screens/Products';
import ProductDetailsScreen from './screens/ProductDetails';
import CartScreen from './screens/Cart';
import ProfileScreen from './screens/Profile';
import OrdersScreen from './screens/Orders';
import MapScreen from './screens/Map';
import RestaurantDetailsScreen from './screens/RestaurantDetails';
import CheckoutScreen from './screens/Checkout';
import SettingsScreen from './screens/Settings';

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const { usuarioLogado } = useContext(AuthContext);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {usuarioLogado == null ? (
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ headerShown: false }} 
          />
        ) : (
          <Stack.Group>
            <Stack.Screen 
              name="Home" 
              component={HomeScreen} 
              options={{ title: 'InfnetFood' }} 
            />
            <Stack.Screen 
              name="Products" 
              component={ProductsScreen} 
              options={({ route }) => ({ title: route.params.categoriaNome })} 
            />
            <Stack.Screen 
              name="ProductDetails" 
              component={ProductDetailsScreen} 
              options={{ title: 'Detalhes do Produto' }} 
            />
            <Stack.Screen 
              name="Cart" 
              component={CartScreen} 
              options={{ title: 'Meu Carrinho' }} 
            />
            <Stack.Screen 
              name="Profile" 
              component={ProfileScreen} 
              options={{ title: 'Meu Perfil' }} 
            />
            <Stack.Screen 
              name="Orders" 
              component={OrdersScreen} 
              options={{ title: 'Meus Pedidos' }} 
            />
            <Stack.Screen 
              name="Map" 
              component={MapScreen} 
              options={{ title: 'Restaurantes Próximos' }} 
            />
            <Stack.Screen 
              name="RestaurantDetails" 
              component={RestaurantDetailsScreen} 
              options={{ title: 'Detalhes do Restaurante' }} 
            />
            <Stack.Screen 
              name="Checkout" 
              component={CheckoutScreen} 
              options={{ title: 'Checkout' }} 
            />
            <Stack.Screen 
              name="Settings" 
              component={SettingsScreen} 
              options={{ title: 'Configurações' }} 
            />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <RootNavigator />
      </CartProvider>
    </AuthProvider>
  );
}