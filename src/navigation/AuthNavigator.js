import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LandingScreenTest from '../screens/auth/LandingScreenTest';
import RegisterScreen from '../screens/auth/RegisterScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import UserTypeScreen from '../screens/auth/UserTypeScreen';
import PersonalInfoScreen from '../screens/profile/PersonalInfoScreen';
import TestPersonalInfoScreen from '../screens/profile/TestPersonalInfoScreen';


const Stack = createStackNavigator();

export default function AuthNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                cardStyle: { backgroundColor: '#F0FAF9' }
            }}
        >
            <Stack.Screen name="Landing" component={LandingScreenTest} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="UserTypeSelection" component={UserTypeScreen} />
            <Stack.Screen name="ProfileInfo" component={TestPersonalInfoScreen} />
        </Stack.Navigator>
    );
}