import React,{useState,useEffect}from 'react';
import { Image, ScrollView, StyleSheet, Text, View,Button,TouchableOpacity, TextInput } from 'react-native';
import Data from "../../components/CategoriesData";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';


import { router } from 'expo-router';
 
export default function HomeScreen() {
  const [searchQuery,setsearchQuery]=useState('');
  const [filterData,setfilterData]=useState(Data);
  useEffect(()=>{
    AsyncStorage.getItem('cart')

  },[]);
  useEffect(()=>{
    if(searchQuery==''){
      setfilterData(Data);
    }
    else{
      const filtered={};
       Object.keys(Data).forEach((category) => {
        const matchedItems = Data[category].filter(item =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
         if (matchedItems.length > 0) {
        filtered[category] = matchedItems;
      }
      });
      setfilterData(filtered);
    }
  }, [searchQuery]);
    
  
  const [cart,setcart]=useState([]);


  useEffect(() => {
    AsyncStorage.getItem('cart').then((data) => {
        if (data) {
            setcart(JSON.parse(data));
        }})
  },[])
   const addTocart=(item)=>{
  AsyncStorage.setItem('cart',JSON.stringify([...cart,item]));
    setcart([...cart,item]);
  
   }
   const handeCart=()=>{
    router.push('/cart')
   }
   const handlesignup=()=>{
    router.push('/signupScreen');
   }
   const makeup =()=>{
    router.push('/makeup');
   }
  return (
    <LinearGradient colors={['#FBD3E9', '#a34b7aff']} style={{flex:1}}>
    <ScrollView style={{marginTop:20}}>
    
      
      
      <View style={styles.Container}>
        <View style={{alignItems:"center",margin:'auto'}} >
        <Text style={styles.Text1}>Glowefy🌸</Text>
        <Text style={{fontSize:18,marginLeft:32,fontStyle:'italic'}}>Your Everyday Glam Partner</Text>
        </View>
       
      </View>
      <View style={{flexDirection:'row',justifyContent:'space-between'}}>
      <View style={{marginLeft:20,marginTop:35}}>
  <TouchableOpacity  onPress={handeCart}>
    
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>🛒Cart:{cart.length}</Text>
     
      </TouchableOpacity>
      
      </View>
      <View style={{alignItems:"flex-end",flexDirection:'column',marginTop:32,marginRight:20}}>
      <TouchableOpacity  onPress={handlesignup}>
        <Text style={{ fontSize: 15, fontWeight: "bold" }}>👤Sign up</Text>
     
      </TouchableOpacity>
      </View>
      </View>
      <View style={{borderWidth:1,borderColor:'black',borderRadius:10,width:'94%',marginLeft:11,marginTop:6}}>
        <TextInput 
        placeholder='Search'
        value={searchQuery}
        onChangeText={setsearchQuery}
          

        />
      </View>

      
      <View  style={styles.categories}>
        <TouchableOpacity onPress={makeup}>
        <Text>Makeup</Text>
        </TouchableOpacity>
        <Text>Skincare</Text>
        <Text>Haircare</Text>
      </View>
      {Object.keys(filterData).map((cat)=>{
        return(
          <View key={cat}>
            <Text style={{ fontSize: 30, fontWeight: "600",marginLeft:10,marginTop:10,marginBottom:10 }}>
               {cat}
      </Text>

      <ScrollView horizontal>{filterData[cat].map((item)=>{
        return(
         <TouchableOpacity 
  key={item.id}
  onPress={() => 
    router.push({
       pathname: `/${item.id}`,

      params: {
        name: item.name,
        price: item.price,
        image: item.image,
        description: item.description
      }
    })
  }
>  
  <View style={{margin:10,padding:10,borderRadius:10}}>
    <Image
      source={{ uri: item.image }}
      style={{width: 100, height: 150, borderRadius: 10}}
    />
    <View style={{width:100,flexDirection:'column'}}>
      <Text style={{ marginTop: 6, fontWeight: "500",textAlign:'center' }}>{item.name}</Text>
      <Text style={{ marginTop: 6, fontWeight: "500",textAlign:'center' }}>${item.price}</Text>
      <Button title="Add To cart" color={"#d48390ff"} onPress={() => addTocart(item)} />
    </View> 
  </View>
</TouchableOpacity>

      )
    })}
  </ScrollView>

      
          </View>
        )
      })}

      
      
    </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  
  Container: {
    margin: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  Text1: {
    fontSize: 34,
    fontStyle:'italic',
   
    fontWeight: '500',
    color: '#B76E79',
    marginLeft:32
    
  },
  categories: {
    flexDirection: "row",
    gap: 80,
    width: 250,
    margin: 16,
    padding: 10
  }
});
