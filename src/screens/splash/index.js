import { View, Text, ImageBackground } from 'react-native';
import React from 'react';

export default function SplashScreen({ navigation }) {
  setTimeout(() => {
    navigation.replace('SiginIn');
  }, 2000);
  return (
    <ImageBackground
      source={require('../../assets/Splashbg.png')}
      style={{ flex: 1, padding: 15 }}
      resizeMode={'cover'}
    >
      <Text
        style={{
          margin: 30,
          fontSize: 25,
          fontWeight: 'bold',
          color: 'white',
        }}
      >
        Online Shopping{' '}
      </Text>
    </ImageBackground>
  );
}
