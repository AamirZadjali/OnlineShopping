import { View, Text, StatusBar } from 'react-native';
import React from 'react';
import InPutFieldComp from '../../components/InPutFieldComp';
import RoundButtonComp from '../../components/RoundButtonComp';

export default function SignUpScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: 'white', padding: 15 }}>
      <StatusBar backgroundColor={'white'} />
      <Text
        style={{
          textAlign: 'center',
          fontSize: 30,
          color: 'black',
          fontWeight: 'bold',
        }}
      >
        Sign Up
      </Text>
      <Text>SignUp here</Text>
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <InPutFieldComp placeholder={'email'} keyboardType={'email-address'} />
        <InPutFieldComp placeholder={'password'} secureTextEntry={true} />
        <RoundButtonComp label={'SignUp'} marginTop={30} />
      </View>
    </View>
  );
}
