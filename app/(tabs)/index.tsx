import { View, Text, ImageBackground } from 'react-native';
import { auth } from '@/firebase/auth';
import { db } from '@/firebase/firestore';

console.log(auth);
console.log(db);

export default function HomeScreen() {
  return (
    <ImageBackground
      source={require('../../assets/images/imj/imj5.jpg')}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={{ color: 'white', fontSize: 30  }}>
          SAFETY
        </Text>
      </View>
    </ImageBackground>
  );
}