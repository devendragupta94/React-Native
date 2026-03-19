import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Lowstock = ({data}) => {
  return (
    <View>
          <View style={styles.headingcontainer}>
            <Text style={styles.headingText}>Items</Text>
            <Text style={styles.headingText}>Quantity</Text>
          </View>
          <FlatList
            data={data}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={[styles.itemcontainer, {backgroundColor : item.stock<20 ? "#ffd1d1": "#d3ffca"}]}>
                <Text style={styles.itemText}>{item.name}</Text>
                <Text style={styles.itemText}>{item.stock}</Text>
              </View>
            )
            }
            contentContainerStyle={{gap:10}}
          />
        </View>
  )
}

export default Lowstock

const styles = StyleSheet.create({
  headingcontainer: {
    paddingVertical:10,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },
  headingText: {
    fontWeight: "500",
    fontSize: 16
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