import React, {useState} from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import type {
  NativeStackScreenProps,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
type RootStackParamList = {
  Splash: undefined;
  Entry: undefined;
  TermsAndConditions: undefined;
};

type RootStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;

type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;

// --- Placeholder for the logo image ---
// You would replace this with your actual image source.
const LOGO_URI = 'https://via.placeholder.com/200';

const Stack = createNativeStackNavigator<RootStackParamList>();

// --- Screen 1: Splash Screen ---
const SplashScreen = ({navigation}: SplashScreenProps) => {
  return (
    <LinearGradient
      colors={['#81C981', '#4CAF50']}
      style={styles.fullScreenGradient}>
      <View style={styles.centerContainer}>
        <Image source={{uri: LOGO_URI}} style={styles.logo} />
        <Text style={styles.title}>Barangay San Miguel</Text>
        <Text style={styles.subtitle}>Health Center</Text>
      </View>
    </LinearGradient>
  );
};

// --- Screen 2: Entry Screen ---
const EntryScreen = () => {
  const navigation = useNavigation<RootStackNavigationProp>();

  return (
    <LinearGradient
      colors={['#81C981', '#4CAF50']}
      style={styles.fullScreenGradient}>
      <View style={styles.centerContainer}>
        {/* ... Logo and Text ... */}
        <TouchableOpacity
          style={styles.getStartedButton}
          onPress={() => navigation.navigate('TermsAndConditions')} // This will now work without errors
        >
          <Text style={styles.getStartedText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

// --- Screen 3: Terms and Conditions Screen ---
const TermsAndConditionsScreen = () => {
  const [agreed, setAgreed] = useState(false);
  const navigation = useNavigation<RootStackNavigationProp>();

  return (
    <LinearGradient
      colors={['#81C981', '#4CAF50']}
      style={[styles.fullScreenGradient, styles.dimBackground]}>
      <SafeAreaView style={styles.termsContainer}>
        <View style={styles.termsCard}>
          <Text style={styles.termsHeader}>Terms and Conditions</Text>
          <ScrollView style={styles.termsScrollArea}>
            <Text style={styles.termsText}>
              Welcome to the Barangay San Miguel Maternity and Childcare
              Inventory System. By accessing or using this system, you agree to
              comply with and be bound by the following terms and conditions.
              Please read these Terms carefully.
              {'\n\n'}
              <Text style={styles.sectionHeading}>
                1. Purpose of the System
              </Text>
              {'\n'}
              The System is intended solely for improving the management of
              maternity and childcare services in Barangay San Miguel. It
              supports personnel through streamlined processes, inventory
              monitoring, notification, and analytics for authorized users.
              {'\n\n'}
              <Text style={styles.sectionHeading}>2. Authorized Users</Text>
              {'\n'}
              The System is accessible only to Barangay Health Personnel,
              Barangay Nutrition Scholars (BNS), Barangay Officials, and other
              authorized personnel as approved by the Barangay council. Users
              must only access features and information relevant to their
              official roles and responsibilities.
              {'\n\n'}
              <Text style={styles.sectionHeading}>
                3. User Responsibilities
              </Text>
              {'\n'}
              Provide accurate and current information when entering or updating
              any record in the System. Maintain the confidentiality of login
              credentials and accounts and do not share. Use the System
              exclusively for legitimate purposes and in compliance with all
              applicable laws and regulations.
            </Text>
          </ScrollView>

          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => setAgreed(!agreed)}>
              {agreed && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>
              Please check if you have read and agree to the terms and
              conditions.
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.agreeButton, !agreed && styles.agreeButtonDisabled]}
            disabled={!agreed}
            onPress={() => {
              // Handle agree action (e.g., navigate to home screen)
              navigation.popToTop(); // Go back to the initial screen
              Alert.alert('You have agreed to the terms!');
            }}>
            <Text style={styles.agreeText}>Agree</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

// --- Main App Component with Navigation ---
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Entry" component={EntryScreen} />
        <Stack.Screen
          name="TermsAndConditions"
          component={TermsAndConditionsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  fullScreenGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 20,
    color: 'white',
    marginTop: 5,
  },
  getStartedButton: {
    backgroundColor: '#3498DB',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 50,
    marginTop: 30,
    elevation: 3,
  },
  getStartedText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  dimBackground: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  termsContainer: {
    flex: 1,
    width: '100%',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  termsCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    maxHeight: '85%',
  },
  termsHeader: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  termsScrollArea: {
    maxHeight: '80%',
  },
  termsText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  sectionHeading: {
    fontWeight: 'bold',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#999',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkmark: {
    color: '#3498DB',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    color: '#555',
  },
  agreeButton: {
    backgroundColor: '#3498DB',
    paddingVertical: 15,
    borderRadius: 50,
    marginTop: 20,
    alignItems: 'center',
  },
  agreeButtonDisabled: {
    backgroundColor: '#ccc',
  },
  agreeText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default App;
