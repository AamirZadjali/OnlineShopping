import { View, Text, Image, StatusBar } from 'react-native';
import React from 'react';
import RoundButtonComp from '../../components/RoundButtonComp';
import FullRoundedButtonCom from '../../components/FullRoundedComp';
import { _signInWithGoogle } from '../../config/firebase/GoogleSignin';

export default function SiginInScreen({ navigation }) {
  async function GoogleSignin() {
    _signInWithGoogle().then(data => {
      if (!data) {
        console.log('=>Error', 'No Data');
        return;
      }
      console.log('=>Success', data);
    });
  }
  return (
    <View style={{ flex: 1 }}>
      <StatusBar backgroundColor={'#ffffff'} />
      <View style={{ flex: 0.5 }}>
        <Image
          style={{
            width: '100%',
            height: '100%',
          }}
          source={require('../../assets/Signup.png')}
        />
      </View>
      <View style={{ flex: 0.5, backgroundColor: '#ffffff' }}>
        <Text
          style={{
            fontSize: 30,
            textAlign: 'center',
            color: 'black',
            fontWeight: 'bold',
          }}
        >
          Hello
        </Text>
        <Text style={{ textAlign: 'center' }}>
          Welcome To Our Online Shopping App
        </Text>
        <View
          style={{
            flexDirection: 'row',
            marginTop: 20,
            justifyContent: 'center',
          }}
        >
          <RoundButtonComp label={'Login'} width={120} />
          <RoundButtonComp
            label={'SignUp'}
            border={true}
            width={120}
            onPress={() => navigation.navigate('SignUpScreen')}
          />
        </View>

        <View
          style={{
            marginTop: 20,
            paddingBottom: 20,
            flex: 1,
            marginTop: 60,
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              textAlign: 'center',
              marginTop: 20,
            }}
          >
            or via social media a
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              marginTop: 15,
            }}
          >
            <FullRoundedButtonCom
              image={require('../../assets/google.png')}
              bg={'#e54545'}
              onPress={() => GoogleSignin()}
            />
            <FullRoundedButtonCom
              image={require('../../assets/facebook.png')}
              bg={'#2d75eb'}
            />
          </View>
        </View>
      </View>
    </View>
  );
}
