import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'


const Profile = ({navigation}) => {
  // const {id, name} = route.params;
  return (
    <SafeAreaView style={{width:"100%", height:"100%", justifyContent:"center", alignItems:"center"}}>
      <Text style={{fontSize: 20, fontWeight:"500", marginBottom:10}}>Profile</Text>
      {/* <Text style={{fontSize: 20, fontWeight:"500", marginBottom:10}}>Id: {id}, Name: {name}</Text> */}
      <Button title="Search" onPress={()=>navigation.navigate("Search")}/>
    </SafeAreaView>
  )
}

export default Profile

const styles = StyleSheet.create({})