import { useState } from 'react'
import { StyleSheet, Text, View, TextInput, Pressable, FlatList } from 'react-native'


const CreateScreen = ({data, setdata}) => {
  const [itemName, setitemName] = useState('')
  const [stockAmt, setstockAmt] = useState('')
  const [isEdit, setisEdit] = useState(false)
  const [edititemId, setedititemId] = useState(null)

  const handlerAddItem = () => {
    const newData = {
      id: Date.now(),
      name: itemName,
      stock: stockAmt
    }
    
    setdata([...data, newData])
    setitemName('')
    setstockAmt('')
    setisEdit(false)
  }

  const deleteItemHandler = (id)=>{
    setdata(data.filter((item)=> item.id !== id))
  }

  const editItemHandler = (item)=>{
    setisEdit(true)
    setitemName(item.name)
    setedititemId(item.id)
  }

  const updateItemHandler = () => {
    setdata(data.map((item)=>(
      item.id === edititemId ? {...item, name: itemName, stock: stockAmt} : item
    )))
    setitemName('')
    setstockAmt('')  
    setisEdit(false)
  }


  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter an item name..."
        placeholderTextColor={"#999999"}
        style={styles.input}
        value={itemName}
        onChangeText={(item) => setitemName(item)}
      />
      <TextInput
        placeholder="Enter an item name..."
        placeholderTextColor={"#999999"}
        style={styles.input}
        value={stockAmt}
        onChangeText={(item) => setstockAmt(item)}
      />
      <Pressable style={styles.button} onPress={()=>isEdit ? updateItemHandler(): handlerAddItem()}>
        <Text style={styles.btnText}>
          {isEdit ? 'Edit Item' : 'Add Item'}
        </Text>
      </Pressable>

      <View style={{marginTop:10}}>
        <Text style={styles.headingText}>All Items in the Stock</Text>
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.itemcontainer, { backgroundColor: item.stock < 20 ? "#ffd1d1" : "#d3ffca" }]}>
              <Text style={styles.itemText}>{item.name}</Text>
              <View style={{flexDirection:'row', gap:15}}>
                <Text style={styles.itemText}>{item.stock}</Text>
                <Pressable onPress={()=>editItemHandler(item)}>
                  <Text style={styles.itemText}>Edit</Text>
                </Pressable>
                <Pressable onPress={()=>deleteItemHandler(item.id)}>
                  <Text style={styles.itemText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )
          }
          contentContainerStyle={{ gap: 10 }}
        />
      </View>


    </View>

  )
}

export default CreateScreen

const styles = StyleSheet.create({
  container: {
    paddingVertical: "4%",
    gap: 10
  },
  input: {
    borderWidth: 0.9,
    borderColor: "#e48888",
    borderRadius: 9,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  button: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 50,
    borderColor: "#c3f898",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#c3f898"
  },
  btnText: {
    color: "#37442c",
    fontSize: 18,
    fontWeight: "bold"
  },
  headingcontainer: {
    paddingVertical:10,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },
  headingText: {
    fontWeight: "500",
    fontSize: 16,
    marginVertical:10
  },
  itemcontainer:{
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical:10,
    borderRadius: 7,
    // marginVertical:5
  },
  itemText:{
    fontWeight: "400",
    fontSize: 14
  }
})