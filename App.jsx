import { StyleSheet, Text, TextInput, View, Button } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const App = () => {

  const [text, setText] = useState('');
  const [submitText, setsubmitText] = useState('');

  const handleSubmit= ()=>{
    setsubmitText(text);
    setText('');
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Devendra Bhai Apka Swagat h</Text>
      <TextInput
        placeholder='Kripya Yha se Likhe...'
        style = {styles.input}
        value={text}
        onChangeText={setText}
      />
      <Button title="Submit" onPress={handleSubmit}/>
      {submitText ? (<Text>Result : {submitText}</Text>):null}
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    gap:10
  },
  text: {
    fontSize: 20,
    fontWeight: "500",
  },
  input:{
    width: "100%",
    borderWidth: 2,
    borderRadius: 5,
    padding: 10,
  }
})