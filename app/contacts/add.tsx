import { SafeAreaView, StyleSheet } from 'react-native';
import AddContactForm from '@/components/contact/AddContactForm';
import { Stack } from 'expo-router';



export default function AddContactScreen() {
  return (
     <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
        <AddContactForm />
    </>
  );
}

