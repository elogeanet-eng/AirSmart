import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Charger les données au démarrage
    useEffect(() => {
        loadStoredData();
    }, []);

    const loadStoredData = async () => {
        try {
            console.log('🔄 Chargement des données stockées...');

            const storedUser = await AsyncStorage.getItem('user');
            const storedOnboarding = await AsyncStorage.getItem('hasCompletedOnboarding');

            console.log('📦 Utilisateur stocké:', storedUser ? 'Oui' : 'Non');
            console.log('📦 Onboarding complété:', storedOnboarding);

            if (storedUser) {
                const userData = JSON.parse(storedUser);
                setUser(userData);
                setIsAuthenticated(true);
                console.log('✅ Utilisateur chargé:', userData.personalInfo?.firstName);
            }

            if (storedOnboarding === 'true') {
                setHasCompletedOnboarding(true);
                console.log('✅ Onboarding déjà complété');
            }

            setLoading(false);
            console.log('✅ Chargement terminé');
        } catch (error) {
            console.error('❌ Erreur lors du chargement:', error);
            setLoading(false);
        }
    };

    // Fonction de connexion (pour plus tard)
    const login = async (email, password) => {
        try {
            console.log('🔐 Tentative de connexion...');
            // TODO: Appel API pour vérifier les credentials

            // Pour l'instant, simuler une connexion réussie
            const userData = {
                email,
                personalInfo: {
                    firstName: 'Utilisateur',
                },
            };

            await AsyncStorage.setItem('user', JSON.stringify(userData));
            await AsyncStorage.setItem('hasCompletedOnboarding', 'true');

            setUser(userData);
            setIsAuthenticated(true);
            setHasCompletedOnboarding(true);

            console.log('✅ Connexion réussie');
            return { success: true };
        } catch (error) {
            console.error('❌ Erreur de connexion:', error);
            return { success: false, error: error.message };
        }
    };

    // Fonction pour compléter l'onboarding
    const completeOnboarding = async (userData) => {
        try {
            console.log('🎯 Finalisation de l\'onboarding...');
            console.log('📦 Données à sauvegarder:', userData);

            // Sauvegarder les données utilisateur
            await AsyncStorage.setItem('user', JSON.stringify(userData));
            await AsyncStorage.setItem('hasCompletedOnboarding', 'true');

            // Mettre à jour l'état
            setUser(userData);
            setIsAuthenticated(true);
            setHasCompletedOnboarding(true);

            console.log('✅ Onboarding complété et sauvegardé');
            console.log('✅ isAuthenticated:', true);
            console.log('✅ hasCompletedOnboarding:', true);

            return { success: true };
        } catch (error) {
            console.error('❌ Erreur lors de la sauvegarde:', error);
            return { success: false, error: error.message };
        }
    };

    // Fonction de déconnexion
    const logout = async () => {
        try {
            console.log('🚪 Déconnexion...');

            await AsyncStorage.removeItem('user');
            await AsyncStorage.removeItem('hasCompletedOnboarding');

            setUser(null);
            setIsAuthenticated(false);
            setHasCompletedOnboarding(false);

            console.log('✅ Déconnexion réussie');
        } catch (error) {
            console.error('❌ Erreur lors de la déconnexion:', error);
        }
    };

    // Fonction pour réinitialiser l'onboarding (utile pour debug)
    const resetOnboarding = async () => {
        try {
            console.log('🔄 Réinitialisation de l\'onboarding...');
            await AsyncStorage.removeItem('hasCompletedOnboarding');
            setHasCompletedOnboarding(false);
            console.log('✅ Onboarding réinitialisé');
        } catch (error) {
            console.error('❌ Erreur lors de la réinitialisation:', error);
        }
    };

    const value = {
        isAuthenticated,
        hasCompletedOnboarding,
        user,
        loading,
        login,
        logout,
        completeOnboarding,
        resetOnboarding,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};