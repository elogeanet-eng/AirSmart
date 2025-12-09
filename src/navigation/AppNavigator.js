import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import des écrans
import LandingScreen from '../screens/LandingScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import PersonalInfoScreen from '../screens/profile/PersonalInfoScreen';
import MedicalInfoRequiredScreen from '../screens/profile/MedicalInfoScreen';
import MedicalInfoOptionalScreen from '../screens/profile/MedicalInfoOptionalScreen';
import DashboardScreen from '../screens/DashboardScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Landing"
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: '#F8FAFC' },
        }}
      >
        <Stack.Screen
          name="Landing"
          component={LandingScreen}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
        />
        <Stack.Screen
          name="PersonalInfo"
          component={PersonalInfoScreen}
        />
        <Stack.Screen
          name="MedicalInfoRequired"
          component={MedicalInfoRequiredScreen}
        />
        <Stack.Screen
          name="MedicalInfoOptional"
          component={MedicalInfoOptionalScreen}
        />
        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;