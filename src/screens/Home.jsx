import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Home = ({navigation}) => {
  return (
    <SafeAreaView style={{width:"100%", height:"100%", justifyContent:"center", alignItems:"center"}}>
      <Text style={{fontSize: 20, fontWeight:"500", marginBottom:10}}>Home</Text>
      <Button title="Profile" onPress={()=>navigation.navigate("Profile")}/>
    </SafeAreaView>
  )
}

export default Home

const styles = StyleSheet.create({})