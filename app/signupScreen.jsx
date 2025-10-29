import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import axios from 'axios';
import { useRouter } from "expo-router";




export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleLogin = () => {
     if(!email || !password){
        alert("please Enter the details");
        return;
    }
   axios.post('http://10.245.246.67:5000/signup',{
    email:email,
    password:password
   }).then(response=>{
    if(response.data.success){
      alert(response.data.message)
      router.replace("/");

      
    }
    
   
    else{
      alert(response.data.message)
    }
   })
   .catch(error=>{
    console.log('Error:', error.response ? error.response.data : error.message);
   })
  };
  return (
    <Animatable.View animation={"fadeInUp"} duration={2000} style={{flex:1}}>
    <LinearGradient colors={['#FBD3E9', '#a34b7aff']} style={{flex:1}}>
      <View style={{alignItem:'center',marginTop:56,marginLeft:"32%"}}>
        <Animatable.Text animation={"pulse"} iterationCount={Infinity} style={{color:'#B76E79',fontSize:34,fontStyle:'italic',fontWeight:'500'}}>Glowefy🌸</Animatable.Text>
      </View>

   
    <View style={{shadowOpacity:0.2,shadowRadius:3,marginTop:"15%",backgroundColor:'rgba(233, 228, 228, 0.9)',margin:10,borderRadius:50,padding:20}}>
      
      
      <Text style={{ fontSize: 34, color: 'rgba(155, 45, 82, 1)', textAlign: 'center', fontWeight: 'bold' }}>Sign up</Text>
      
      <View style={{ height: 340, backgroundColor: 'rgba(255, 223, 225, 1)', marginTop: 9, borderRadius: 50 }}>
        <View style={styles.inputBox}>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
          />
        </View>
        <View style={styles.inputBox}>
          <TextInput
            placeholder="Password"
            placeholderTextColor="#666"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
          />
        </View>
        
        <LinearGradient 
  colors={['#FFB6C1', '#ebc6d8ff', '#FFC0CB']}

  style={{ borderRadius: 12, marginTop: 30, marginLeft: 18, padding: 10,width:"89%" }}
>
  <TouchableOpacity onPress={handleLogin}>
    <Text style={{ fontSize: 19, textAlign: 'center',fontWeight:'bold' }}>
      Sign up
    </Text>
  </TouchableOpacity>
</LinearGradient>

        
        <TouchableOpacity>
        <View style={{flexDirection: 'row',
justifyContent: 'center',
alignItems: 'center',
backgroundColor: '#fff',
borderRadius: 10,
borderWidth: 1,
borderColor: '#ccc',
height:40,marginTop:20,width:"89%",marginLeft:18,flexDirection:"row"
}}>
          <Image
            source={{ uri: 'data:image/webp;base64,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' }}
            style={{ width: 20, height: 21, marginRight: 10 }}
          />
  
          <Text>Sign in with Google</Text>
        </View>
        </TouchableOpacity>
      </View>
      </View>
    
   </LinearGradient>
    </Animatable.View>
  );
}

const styles = StyleSheet.create({
  inputBox: {
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 9,
    marginVertical: 16,
    marginHorizontal: 20,
    paddingHorizontal: 10,
  },
  input: {
    height: 50,
    fontSize: 18,
  }
});