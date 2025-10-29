import { Text, View, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import makeupData from "../../components/makeupData";
import { useState,useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function Makeup() {

  const router = useRouter();
  const [searchData,setsearchData]=useState('');
  const [filterData,setfilterData]=useState(makeupData);
  useEffect(()=>{
      AsyncStorage.getItem('cart')
  
    },[]);
    useEffect(()=>{
      if(searchData===''){
        setfilterData(makeupData);
      }
      else{
        const filtered = makeupData.filter(item =>
          item.name.toLowerCase().includes(searchData.toLowerCase())
        );
        setfilterData(filtered);
      }
    }, [searchData]);
      
    
  return (
    <ScrollView style={{ padding: 10 }}>
      <View style={{height:38,borderWidth:1,borderRadius:10,marginTop:4,paddingHorizontal:10,justifyContent:'center'}}>
        <TextInput
        placeholder='search'
        value={searchData}
          onChangeText={setsearchData}
        />
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between',marginTop:20 }}>
        {filterData.map((item) => {
          return (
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
              style={{ width: '48%' }}
            >
              <View
                style={{
                  height: 230,
                  marginBottom: 15,
                  borderRadius: 11,
                  backgroundColor: '#ffe4f0',
                  alignItems: 'center',
                  padding: 10,
                }}
              >
                <Image
                  source={{ uri: item.image }}
                  style={{ width: 100, height: 150, borderRadius: 10 }}
                />
                <Text style={{ fontSize: 12, fontWeight: '600', textAlign: 'center', marginTop: 5 }}>
                  {item.name}
                </Text>
                <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#a34b7a', marginTop: 3 }}>
               ${item.price}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}