import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import MainNavigator from './src/navigator/MainNavigator';
import {NavigationContainer} from '@react-navigation/native'


export default function App() {
  return (
    <SafeAreaProvider>
      <HomeScreen />
    </SafeAreaProvider>
  );
}

