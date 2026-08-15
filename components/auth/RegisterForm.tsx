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

import { register } from '@/services/auth/register';


// ============================================================
// VALIDATION
// ============================================================

const registerSchema = z
  .object({

    firstName: z
      .string()
      .min(2, 'Le prénom doit contenir au moins 2 caractères'),

    lastName: z
      .string()
      .min(2, 'Le nom doit contenir au moins 2 caractères'),

    email: z
      .string()
      .email('Adresse e-mail invalide'),

    phone: z
      .string()
      .min(8, 'Numéro de téléphone invalide'),

    password: z
      .string()
      .min(8, 'Au moins 8 caractères')
      .regex(/[A-Z]/, 'Une lettre majuscule est requise')
      .regex(/[a-z]/, 'Une lettre minuscule est requise')
      .regex(/[0-9]/, 'Un chiffre est requis'),

    confirmPassword: z
      .string(),

  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: 'Les mots de passe ne correspondent pas',
      path: ['confirmPassword'],
    }
  );


type RegisterFormData =
  z.infer<typeof registerSchema>;


// ============================================================
// COMPONENT
// ============================================================

export default function RegisterForm() {

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);


  const {
    control,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<RegisterFormData>({

    resolver: zodResolver(registerSchema),

    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },

  });


  // ==========================================================
  // REGISTER
  // ==========================================================

  async function onSubmit(
    data: RegisterFormData
  ) {

    try {

      await register({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        password: data.password,
      });

      Alert.alert(
        'Compte créé',
        'Votre compte a été créé avec succès.',
        [
          {
            text: 'Se connecter',
            onPress: () =>
              router.replace('/(auth)/login'),
          },
        ]
      );

    } catch (error: any) {

      Alert.alert(
        'Erreur',
        error?.message ||
          'Impossible de créer le compte.'
      );

    }

  }


  // ==========================================================
  // INPUT COMPONENT
  // ==========================================================

  function renderInput(
    name: keyof RegisterFormData,
    placeholder: string,
    icon: keyof typeof Ionicons.glyphMap,
    secureTextEntry = false,
    showPasswordButton = false,
  ) {

    return (

      <Controller
        control={control}
        name={name}
        render={({
          field: {
            onChange,
            value,
          },
        }) => (

          <View
            style={[
              styles.inputContainer,
              errors[name] &&
                styles.inputError,
            ]}
          >

            <Ionicons
              name={icon}
              size={21}
              color="#AEB8CC"
              style={styles.inputIcon}
            />

            <TextInput
              style={styles.input}
              placeholder={placeholder}
              placeholderTextColor="#8D98AE"
              value={value}
              onChangeText={onChange}
              secureTextEntry={
                secureTextEntry
              }
              autoCapitalize={
                name === 'email'
                  ? 'none'
                  : 'sentences'
              }
              autoCorrect={false}
            />

            {showPasswordButton && (

              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => {

                  if (
                    name === 'password'
                  ) {

                    setShowPassword(
                      previous => !previous
                    );

                  } else {

                    setShowConfirmPassword(
                      previous => !previous
                    );

                  }

                }}
              >

                <Ionicons
                  name={
                    (
                      name === 'password'
                        ? showPassword
                        : showConfirmPassword
                    )
                      ? 'eye-outline'
                      : 'eye-off-outline'
                  }
                  size={22}
                  color="#AEB8CC"
                />

              </TouchableOpacity>

            )}

          </View>

        )}
      />

    );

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
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={
          styles.scrollContent
        }
      >

        <View style={styles.container}>


          {/* ==================================================
              BACK
          ================================================== */}

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >

            <Ionicons
              name="arrow-back"
              size={30}
              color="#FFFFFF"
            />

          </TouchableOpacity>


          {/* ==================================================
              ICON
          ================================================== */}

          <View style={styles.iconContainer}>

            <Ionicons
              name="person-add"
              size={52}
              color="#FFFFFF"
            />

            <View style={styles.plusContainer}>

              <Text style={styles.plus}>
                +
              </Text>

            </View>

          </View>


          {/* ==================================================
              HEADER
          ================================================== */}

          <Text style={styles.title}>
            Créer un compte
          </Text>

          <Text style={styles.subtitle}>
            Remplissez les informations ci-dessous
          </Text>

          <Text style={styles.subtitle}>
            pour créer votre compte.
          </Text>


          {/* ==================================================
              PRENOM
          ================================================== */}

          <View style={styles.field}>

            {renderInput(
              'firstName',
              'Prénom',
              'person-outline'
            )}

            {errors.firstName && (
              <Text style={styles.error}>
                {errors.firstName.message}
              </Text>
            )}

          </View>


          {/* ==================================================
              NOM
          ================================================== */}

          <View style={styles.field}>

            {renderInput(
              'lastName',
              'Nom',
              'person-outline'
            )}

            {errors.lastName && (
              <Text style={styles.error}>
                {errors.lastName.message}
              </Text>
            )}

          </View>


          {/* ==================================================
              EMAIL
          ================================================== */}

          <View style={styles.field}>

            {renderInput(
              'email',
              'Email',
              'mail-outline'
            )}

            {errors.email && (
              <Text style={styles.error}>
                {errors.email.message}
              </Text>
            )}

          </View>

          <View style={styles.field}>

        {renderInput(
          'phone',
          'Téléphone',
          'call-outline'
        )}

        {errors.phone && (
          <Text style={styles.error}>
            {errors.phone.message}
          </Text>
        )}

      </View>


          {/* ==================================================
              PASSWORD
          ================================================== */}

          <View style={styles.field}>

            {renderInput(
              'password',
              'Mot de passe',
              'lock-closed-outline',
              !showPassword,
              true
            )}

            {errors.password && (
              <Text style={styles.error}>
                {errors.password.message}
              </Text>
            )}

          </View>


          {/* ==================================================
              CONFIRM PASSWORD
          ================================================== */}

          <View style={styles.field}>

            {renderInput(
              'confirmPassword',
              'Confirmer le mot de passe',
              'lock-closed-outline',
              !showConfirmPassword,
              true
            )}

            {errors.confirmPassword && (
              <Text style={styles.error}>
                {errors.confirmPassword.message}
              </Text>
            )}

          </View>


          {/* ==================================================
              PASSWORD REQUIREMENTS
          ================================================== */}

          <View style={styles.requirements}>

            <Text style={styles.requirementsTitle}>
              Le mot de passe doit contenir :
            </Text>


            <Text style={styles.requirement}>
              ◉  Au moins 8 caractères
            </Text>

            <Text style={styles.requirement}>
              ◉  Une lettre majuscule
            </Text>

            <Text style={styles.requirement}>
              ◉  Une lettre minuscule
            </Text>

            <Text style={styles.requirement}>
              ◉  Un chiffre
            </Text>

          </View>


          {/* ==================================================
              REGISTER BUTTON
          ================================================== */}

          <TouchableOpacity
            style={[
              styles.registerButton,
              isSubmitting &&
                styles.disabledButton,
            ]}
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
            activeOpacity={0.85}
          >

            <Text style={styles.registerButtonText}>
              {isSubmitting
                ? 'Création...'
                : "S'inscrire"}
            </Text>

          </TouchableOpacity>


          {/* ==================================================
              LOGIN LINK
          ================================================== */}

          <View
            style={styles.loginContainer}
          >

            <Text style={styles.loginQuestion}>
              Tu as déjà un compte ?
            </Text>

            <TouchableOpacity
              onPress={() =>
                router.replace(
                  '/(auth)/login'
                )
              }
            >

              <Text style={styles.loginLink}>
                Se connecter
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

    paddingTop: 40,

    paddingBottom: 25,

  },


  // ==========================================================
  // BACK
  // ==========================================================

  backButton: {

    width: 45,

    height: 45,

    justifyContent: 'center',

    alignItems: 'flex-start',

    marginBottom: 8,

  },


  // ==========================================================
  // ICON
  // ==========================================================

  iconContainer: {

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

    alignSelf: 'center',

    marginBottom: 20,
    

  },


  plusContainer: {

    position: 'absolute',

    left: 3,

    top: 12,

  },


  plus: {

    color: '#FFFFFF',

    fontSize: 25,

    fontWeight: '600',

  },


  // ==========================================================
  // HEADER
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
  // INPUTS
  // ==========================================================

  field: {

    marginTop: 15,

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

    marginRight: 13,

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
  // REQUIREMENTS
  // ==========================================================

  requirements: {

    marginTop: 8,

    padding: 18,

    borderRadius: 17,

    backgroundColor:
      'rgba(20, 31, 55, 0.70)',

    borderWidth: 1,

    borderColor:
      'rgba(120, 140, 185, 0.20)',

  },


  requirementsTitle: {

    color: '#D6DCEA',

    fontSize: 14,

    marginBottom: 10,

  },


  requirement: {

    color: '#B6C0D4',

    fontSize: 13,

    lineHeight: 22,

  },


  // ==========================================================
  // REGISTER BUTTON
  // ==========================================================

  registerButton: {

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


  disabledButton: {

    opacity: 0.6,

  },


  registerButtonText: {

    color: '#FFFFFF',

    fontSize: 19,

    fontWeight: '700',

  },


  // ==========================================================
  // LOGIN
  // ==========================================================

  loginContainer: {

    alignItems: 'center',

    marginTop: 38,

  },


  loginQuestion: {

    color: '#B7C0D4',

    fontSize: 15,

    marginBottom: 9,

  },


  loginLink: {

    color: '#3e71d1',

    fontSize: 15,

    fontWeight: '700',

  },

});