import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

export default function SettingsScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const alternarTema = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <View style={[styles.container, isDarkMode ? styles.bgDark : styles.bgLight]}>
      <Text style={[styles.title, isDarkMode ? styles.textDark : styles.textLight]}>
        Preferências do Aplicativo
      </Text>

      <View style={[styles.settingCard, isDarkMode ? styles.cardDark : styles.cardLight]}>
        <Text style={[styles.settingText, isDarkMode ? styles.textDark : styles.textLight]}>
          Modo Escuro
        </Text>
        
        <Switch
          value={isDarkMode}
          onValueChange={alternarTema}
          trackColor={{ false: 'gray', true: 'green' }}
          thumbColor="white"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  bgLight: {
    backgroundColor: 'whitesmoke',
  },
  bgDark: {
    backgroundColor: 'black',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  textLight: {
    color: 'black',
  },
  textDark: {
    color: 'white',
  },
  settingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderRadius: 8,
  },
  cardLight: {
    backgroundColor: 'white',
  },
  cardDark: {
    backgroundColor: 'gray',
  },
  settingText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});