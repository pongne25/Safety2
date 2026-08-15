import React, { useState } from 'react';

import {
  Controller,
  useForm,
} from 'react-hook-form';

import {
  zodResolver,
} from '@hookform/resolvers/zod';

import { z } from 'zod';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { router } from 'expo-router';

import { login } from '@/services/auth/login';

import { useAuth } from '@/hooks/useAuth';


// ============================================================
// VALIDATION
// ============================================================

const loginSchema = z.object({

  email: z
    .string()
    .email('Adresse e-mail invalide'),

  password: z
    .string()
    .min(
      6,
      'Le mot de passe doit contenir au moins 6 caractères'
    ),

});

type LoginFormData = z.infer<typeof loginSchema>;


// ============================================================
// COMPONENT
// ============================================================

export default function LoginForm() {

  const { setUser } = useAuth();

  const [showPassword, setShowPassword] =
    useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({

    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: '',
      password: '',
    },

  });


  // ==========================================================
  // LOGIN
  // ==========================================================

  async function onSubmit(
    data: LoginFormData
  ) {

    try {

      const profile = await login(
        data.email,
        data.password
      );

      if (profile) {
        setUser(profile);
      }

      router.replace('/(tabs)');

    } catch (error) {

      Alert.alert(
        'Connexion impossible',
        'Adresse e-mail ou mot de passe incorrect.'
      );

    }

  }


  // ==========================================================
  // UI
  // ==========================================================

  return (

    <KeyboardAvoidingView
      style={styles.keyboard}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.container}>


          {/* ==================================================
              HEADER
          ================================================== */}

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >

            <Ionicons
              name="arrow-back"
              size={30}
              color="#FFFFFF"
            />

          </TouchableOpacity>


          {/* Shield */}
          <View style={styles.shieldContainer}>

            <View style={styles.shieldGlow}>

              <Ionicons
                name="lock-open-outline"
                size={52}
                color="#FFFFFF"
              />

            </View>

          </View>


          {/* Title */}

          <Text style={styles.title}>
            Connexion
          </Text>


          {/* Subtitle */}

          <Text style={styles.subtitle}>
            Bienvenue ! Connectez-vous à votre
          </Text>

          <Text style={styles.subtitle}>
            compte Safety.
          </Text>


          {/* ==================================================
              EMAIL
          ================================================== */}

          <View style={styles.fieldContainer}>

            <Text style={styles.label}>
              Email
            </Text>


            <View
              style={[
                styles.inputContainer,
                errors.email && styles.inputError,
              ]}
            >

              <Ionicons
                name="mail-outline"
                size={25}
                color="#B6C0D4"
                style={styles.inputIcon}
              />


              <Controller
                control={control}
                name="email"
                render={({
                  field: {
                    onChange,
                    value,
                  },
                }) => (

                  <TextInput
                    style={styles.input}
                    placeholder="Entrez votre email"
                    placeholderTextColor="#8D98AE"
                    value={value}
                    onChangeText={onChange}
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="email-address"
                  />

                )}
              />

            </View>


            {errors.email && (

              <Text style={styles.error}>
                {errors.email.message}
              </Text>

            )}

          </View>


          {/* ==================================================
              PASSWORD
          ================================================== */}

          <View style={styles.fieldContainer}>

            <Text style={styles.label}>
              Mot de passe
            </Text>


            <View
              style={[
                styles.inputContainer,
                errors.password && styles.inputError,
              ]}
            >

              <Ionicons
                name="lock-closed-outline"
                size={25}
                color="#B6C0D4"
                style={styles.inputIcon}
              />


              <Controller
                control={control}
                name="password"
                render={({
                  field: {
                    onChange,
                    value,
                  },
                }) => (

                  <TextInput
                    style={styles.input}
                    placeholder="Entrez votre mot de passe"
                    placeholderTextColor="#8D98AE"
                    value={value}
                    onChangeText={onChange}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                  />

                )}
              />


              <TouchableOpacity
                onPress={() =>
                  setShowPassword(
                    previous => !previous
                  )
                }
                style={styles.eyeButton}
              >

                <Ionicons
                  name={
                    showPassword
                      ? 'eye-outline'
                      : 'eye-off-outline'
                  }
                  size={25}
                  color="#B6C0D4"
                />

              </TouchableOpacity>

            </View>


            {errors.password && (

              <Text style={styles.error}>
                {errors.password.message}
              </Text>

            )}

          </View>


          {/* ==================================================
              FORGOT PASSWORD
          ================================================== */}

          <TouchableOpacity
            style={styles.forgotButton}
            activeOpacity={0.7}
            onPress={() => {
              Alert.alert(
                'Mot de passe oublié',
                'La récupération du mot de passe sera disponible prochainement.'
              );
            }}
          >

            <Text style={styles.forgotText}>
              Mot de passe oublié ?
            </Text>

          </TouchableOpacity>


          {/* ==================================================
              LOGIN BUTTON
          ================================================== */}

          <TouchableOpacity
            style={[
              styles.loginButton,
              isSubmitting &&
                styles.loginButtonDisabled,
            ]}
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
            activeOpacity={0.85}
          >

            <Text style={styles.loginButtonText}>
              {isSubmitting
                ? 'Connexion...'
                : 'Se connecter'}
            </Text>

          </TouchableOpacity>


          {/* ==================================================
              division
          ================================================== */}

          <View style={styles.divisionContainer}>

            <View style={styles.division} />

            <Text style={styles.divisionText}>
              ou
            </Text>

            <View style={styles.division} />

          </View>


          {/* ==================================================
              phone
          ================================================== */}

          <TouchableOpacity
            style={styles.phoneButton}
            activeOpacity={0.8}
            onPress={() => {
              Alert.alert(
                'phone',
                'La connexion avec phone sera disponible prochainement.'
              );
            }}
          >

            <View style={styles.phoneIcon}>

              <Text style={styles.phoneG}>
                G
              </Text>

            </View>

            <Text style={styles.phoneText}>
              se connecter avec un numero de telephone
            </Text>

          </TouchableOpacity>


          {/* ==================================================
              REGISTER
          ================================================== */}

          <View style={styles.registerContainer}>

            <Text style={styles.registerQuestion}>
  Tu n'as pas encore de compte ?
</Text>

<TouchableOpacity
  onPress={() =>
    router.push('/(auth)/register')
  }
>
  <Text style={styles.registerLink}>
    Créer un compte
  </Text>
</TouchableOpacity>

          </View>


        </View>

      </ScrollView>
      
    </KeyboardAvoidingView>

  );

}


// ============================================================
// STYLES
// ============================================================

const styles = StyleSheet.create({

  keyboard: {

    flex: 1,

  },


  scrollContent: {

    flexGrow: 1,

  },


  container: {

    flex: 1,

    paddingHorizontal: 20,

    paddingTop: 10,

    paddingBottom: 25,

  },


  backButton: {

    width: 45,

    height: 45,

    justifyContent: 'center',

    alignItems: 'flex-start',

    marginBottom: 5,

  },


  shieldContainer: {

    alignItems: 'center',

    justifyContent: 'center',

    marginBottom: 5,

  },


  shieldGlow: {

    width: 80,

    height: 80,

    borderRadius: 20,

    justifyContent: 'center',

    alignItems: 'center',

    backgroundColor: '#3257d1',

    borderWidth: 1,

    opacity:0.9,

    borderColor: '#8C35FF',

    shadowColor: '#553BFF',

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 0.8,

    shadowRadius: 25,

    elevation: 15,

  },


  // ==========================================================
  // TITLES
  // ==========================================================

  title: {

    color: '#FFFFFF',

    fontSize: 32,

    fontWeight: '800',

    textAlign: 'center',

    marginBottom: 12,

  },


  subtitle: {

    color: '#B7C0D4',

    fontSize: 15,

    lineHeight: 27,

    textAlign: 'center',

  },


  // ==========================================================
  // FIELDS
  // ==========================================================

  fieldContainer: {

    marginTop: 15,

  },


  label: {

    color: '#FFFFFF',

    fontSize: 15,

    fontWeight: '500',

    marginBottom: 10,

  },


  inputContainer: {

    height: 50,

    borderRadius: 17,

    borderWidth: 1,

    borderColor: 'rgba(122, 142, 190, 0.30)',

    backgroundColor:
      'rgba(21, 32, 57, 0.55)',

    flexDirection: 'row',

    alignItems: 'center',

    paddingHorizontal: 18,

  },


  inputError: {

    borderColor: '#FF5B6E',

  },


  inputIcon: {

    marginRight: 10,

  },


  input: {

    flex: 1,

    height: '100%',

    color: '#FFFFFF',

    fontSize: 17,

  },


  eyeButton: {

    padding: 5,

    marginLeft: 5,

  },


  error: {

    color: '#FF6677',

    fontSize: 11,

    marginTop: 7,

  },


  // ==========================================================
  // FORGOT PASSWORD
  // ==========================================================

  forgotButton: {

    alignSelf: 'flex-end',

    marginTop: 13,

  },


  forgotText: {

    color: '#af91df',

    fontSize: 15,

    fontWeight: '600',

  },


  // ==========================================================
  // LOGIN BUTTON
  // ==========================================================

  loginButton: {

    height: 50,

    borderRadius: 18,

    marginTop: 35,

    justifyContent: 'center',

    alignItems: 'center',

    backgroundColor: '#3257d1',

    shadowColor: '#693CFF',

    shadowOffset: {
      width: 0,
      height: 5,
    },

    shadowOpacity: 0.35,

    shadowRadius: 12,

    elevation: 8,
    opacity:0.9,

  },


  loginButtonDisabled: {

    opacity: 0.6,

  },


  loginButtonText: {

    color: '#FFFFFF',

    fontSize: 17,

    fontWeight: '700',

  },


  // ==========================================================
  // division
  // ==========================================================

  divisionContainer: {

    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 10,

  },


  division: {

    flex: 1,

    height: 1,

    backgroundColor:
      'rgba(132, 146, 180, 0.20)',

  },


  divisionText: {

    color: '#AEB8CC',

    fontSize: 17,

    marginHorizontal: 16,

  },


  // ==========================================================
  // phone
  // ==========================================================

  phoneButton: {

    height: 62,

    borderRadius: 17,

    borderWidth: 1,

    borderColor:
      'rgba(137, 151, 190, 0.45)',

    marginTop: 10,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

  },


  phoneIcon: {

    width: 20,

    height: 25,

    justifyContent: 'center',

    alignItems: 'center',

    marginRight: 10,

  },


  phoneG: {

    color: '#FFFFFF',

    fontSize: 24,

    fontWeight: '800',

  },


  phoneText: {

    color: '#FFFFFF',

    fontSize: 14,

    fontWeight: '500',

  },


  // ==========================================================
  // REGISTER
  // ==========================================================

  registerContainer: {

    alignItems: 'center',

    marginTop: 48,

  },


  registerQuestion: {

    color: '#B8C1D4',

    fontSize: 15,

    marginBottom: 10,

  },


  registerLink: {

    color: '#3e71d1',

    fontSize: 15,

    fontWeight: '700',

  },

});