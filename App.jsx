import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HomeScreen from './src/Homescreen'
import { SafeAreaView } from 'react-native-safe-area-context'

const App = () => {
  return (
    <SafeAreaView>
      <HomeScreen/>
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({})