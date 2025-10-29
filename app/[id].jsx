import { useLocalSearchParams } from "expo-router"; 
import React,{useEffect, useState}from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity,Button } from "react-native";
import Data from "../components/CategoriesData";

import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";




export default function CategoryScreen() {
    const [cart,setcart]=useState([]);

    useEffect(() => {
        AsyncStorage.getItem('cart').then((data) => {
            if (data) {
                setcart(JSON.parse(data));
            }
        })
    })
   
  const addTocart = async (item) => {
    const updatedCart = [...cart, item];
    await AsyncStorage.setItem('cart', JSON.stringify(updatedCart));
    setcart(updatedCart);
  };
   const handeCart=()=>{
    router.push('/cart')
   }
const {image,name,price,description}=useLocalSearchParams();
    const item = { image, name, price, description };
    return(
        <ScrollView style={{height:"100%",width:"100%"}}>
            <View >
             <Image   source={{ uri:image }}
              style={{ width:"100%", height:345 }}
             />
            </View>
            <View style={{padding:6}}>
                <Text style={{fontSize:21,margin:3,color:'#FF6F91',fontWeight:'bold',}}>{name}</Text>
                <Text style={{margin:3}}>{description}</Text>
            </View>
            <View>
                <Text style={{color:'#c4556fff',fontSize:20,margin:3}}> ${price}</Text>  
            </View>
               <View style={{flex:1,padding:60}}>
              <Button title="Add To cart" color={"#FC6C85"} onPress={() => addTocart(item)} />
            </View>
        </ScrollView>
    )
}
