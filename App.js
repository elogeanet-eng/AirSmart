import React, { useState, useContext, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AuthProvider, AuthContext } from './src/context/AuthContext';
import LandingScreenTest from './src/screens/auth/LandingScreenTest';
import LoginScreenSimple from './src/screens/auth/LoginScreenSimple';
import RegisterScreen from './src/screens/auth/RegisterScreen';
import UserTypeSelectionScreen from './src/screens/profile/UserTypeSelectionScreen';
import PersonalInfoScreen from './src/screens/profile/PersonalInfoScreen';
import MedicalInfoScreen from './src/screens/profile/MedicalInfoScreen';
import AllergiesScreen from './src/screens/profile/AllergiesScreen';
import LifestyleScreen from './src/screens/profile/LifestyleScreen';
import TreatmentScreen from './src/screens/profile/TreatmentScreen';
import DisclaimerScreen from './src/screens/profile/DisclaimerScreen';
import MainNavigator from './src/navigation/MainNavigator';

function AppContent() {
    const { isAuthenticated, hasCompletedOnboarding, loading } = useContext(AuthContext);
    const [currentScreen, setCurrentScreen] = useState('Landing');
    const [registrationData, setRegistrationData] = useState({});

    // Debug: Afficher l'état à chaque changement
    useEffect(() => {
        console.log('📱 État de l\'app:');
        console.log('  - isAuthenticated:', isAuthenticated);
        console.log('  - hasCompletedOnboarding:', hasCompletedOnboarding);
        console.log('  - loading:', loading);
        console.log('  - currentScreen:', currentScreen);
    }, [isAuthenticated, hasCompletedOnboarding, loading, currentScreen]);
    // Réinitialiser l'écran à 'Landing' lors de la déconnexion
    useEffect(() => {
        if (!isAuthenticated && !hasCompletedOnboarding && !loading) {
            console.log('🔄 Déconnexion détectée - Retour au Landing');
            setCurrentScreen('Landing');
            setRegistrationData({});
        }
    }, [isAuthenticated, hasCompletedOnboarding, loading]);

    const navigation = {
        navigate: (screen, params) => {
            console.log(`🧭 Navigation vers: ${screen}`);
            if (params) {
                setRegistrationData({ ...registrationData, ...params });
            }
            setCurrentScreen(screen);
        },
        goBack: () => {
            const screenFlow = [
                'Landing',
                'Register',
                'UserTypeSelection',
                'PersonalInfo',
                'MedicalInfo',
                'Allergies',
                'Lifestyle',
                'Treatment',
                'Disclaimer'
            ];

            const currentIndex = screenFlow.indexOf(currentScreen);
            if (currentIndex > 0) {
                console.log(`⬅️ Retour vers: ${screenFlow[currentIndex - 1]}`);
                setCurrentScreen(screenFlow[currentIndex - 1]);
            } else if (currentScreen === 'Login') {
                setCurrentScreen('Landing');
            }
        },
    };

    // Afficher un écran de chargement pendant la vérification
    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Chargement...</Text>
            </View>
        );
    }

    // Si authentifié ET onboarding complété → MainNavigator (avec tabs)
    if (isAuthenticated && hasCompletedOnboarding) {
        console.log('✅ Affichage du MainNavigator avec tabs');
        return <MainNavigator />;
    }

    console.log('📄 Affichage de l\'écran:', currentScreen);

    const renderScreen = () => {
        switch (currentScreen) {
            case 'Landing':
                return <LandingScreenTest navigation={navigation} />;
            case 'Login':
                return <LoginScreenSimple navigation={navigation} />;
            case 'Register':
                return <RegisterScreen navigation={navigation} />;
            case 'UserTypeSelection':
                return <UserTypeSelectionScreen navigation={navigation} registrationData={registrationData} />;
            case 'PersonalInfo':
                return <PersonalInfoScreen navigation={navigation} registrationData={registrationData} />;
            case 'MedicalInfo':
                return <MedicalInfoScreen navigation={navigation} registrationData={registrationData} />;
            case 'Allergies':
                return <AllergiesScreen navigation={navigation} registrationData={registrationData} />;
            case 'Lifestyle':
                return <LifestyleScreen navigation={navigation} registrationData={registrationData} />;
            case 'Treatment':
                return <TreatmentScreen navigation={navigation} registrationData={registrationData} />;
            case 'Disclaimer':
                return <DisclaimerScreen navigation={navigation} registrationData={registrationData} />;
            default:
                return <LandingScreenTest navigation={navigation} />;
        }
    };

    return (
        <>
            <StatusBar style="dark" />
            {renderScreen()}
        </>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F7FA',
    },
    loadingText: {
        fontSize: 18,
        color: '#666666',
    },
});