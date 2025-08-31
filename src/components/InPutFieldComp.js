import { View, Text, TextInput } from 'react-native';
import React from 'react';

export default function InPutFieldComp({
  placeholder,
  keyboardType = 'default',
  secureTextEntry = false,
}) {
  return (
    <View
      style={{
        borderBottomColor: '#EAECEE',
        borderBottomWidth: 1,
        marginBottom: 15,
      }}
    >
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={'grey'}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}
