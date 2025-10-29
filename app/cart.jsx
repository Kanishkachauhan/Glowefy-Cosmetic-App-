import AsyncStorage from "@react-native-async-storage/async-storage";

import React, { useState} from "react";
import { View, Text, ScrollView } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from "@react-navigation/elements";
import { useFocusEffect } from "@react-navigation/native";
import * as Animatable from 'react-native-animatable';


export default function CartScreen() {
  const [cart,setcart]=useState([]);
  useFocusEffect(
React.useCallback(()=>{
    const fetchCart=async()=>{
      let cartData=await AsyncStorage.getItem("cart");
      if(cartData){
        setcart(JSON.parse(cartData));
      }
    }
   fetchCart();
  },[]))
  
 const removeItem = async (item) => {
  let newcart = cart.filter((cartItem) => cartItem.id != item.id);
  await AsyncStorage.setItem("cart", JSON.stringify(newcart));
  setcart(newcart);
};

 
 
  

  return (
    <Animatable.View animation={"fadeInUp"} duration={2000} style={{flex:1}}>
    <LinearGradient colors={['#ebd9e3ff', '#a34b7aff']} style={{flex:1,padding:20}}>
    <ScrollView style={{ flex: 1,marginTop:40 }}>
      
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>🛒Cart:{cart?.length}</Text>
        {(cart?.length==0)?(<Text>No item</Text>):(
          
          cart?.map((item,index)=>(
            
                        <View  key={index} style={{height:50,borderRadius:12,marginTop:10,
                        flexDirection:'row',justifyContent:'space-between',alignItems:'center',
                        padding:10,backgroundColor:'#bd88a4ff',borderRadius:12}}>

                          <Text >{item.name}</Text>
                          <Text>${item.price}</Text>
            
                          <Button title="🗑" onPress={()=> removeItem(item)} />
                     </View>
                      )))
                      }
                      <LinearGradient colors={['#FBD3E9', '#972d66ff']} style={{flex:1,marginTop:23,borderRadius:14,
                        height:45,alignItems:'center'
                      }}>
                           <View style={{flexDirection:'row',marginTop:6,}}>
                            <Text style={{fontSize:23,fontWeight:'400'}}>Total</Text>
                            <Text style={{fontSize:21}}> ${cart.reduce((sum, item) => sum + item.price, 0)}</Text>
                           </View>
                           </LinearGradient>
                     
              </ScrollView>
              
              </LinearGradient>
              </Animatable.View>
            )
          }