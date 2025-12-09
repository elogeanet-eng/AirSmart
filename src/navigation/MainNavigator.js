import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import HomeScreen from '../screens/home/HomeScreen';
import SymptomsScreen from '../screens/symptoms/SymptomsScreen';
import HistoryScreen from '../screens/history/HistoryScreen';
import EducationScreen from '../screens/education/EducationScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import EmergencyScreen from '../screens/emergency/EmergencyScreen';

export default function MainNavigator() {
    const [activeTab, setActiveTab] = useState('Accueil');

    const tabs = [
        { name: 'Accueil', icon: '🏠', label: 'Accueil' },
        { name: 'Saisie', icon: '📝', label: 'Saisie' },
        { name: 'Historique', icon: '📊', label: 'Historique' },
        { name: 'Education', icon: '📚', label: 'Éducation' },
        { name: 'Parametres', icon: '⚙️', label: 'Paramètres' },
    ];

    // Fonction de navigation pour passer aux écrans
    const navigateToTab = (tabName) => {
        setActiveTab(tabName);
    };

    const renderScreen = () => {
        switch (activeTab) {
            case 'Accueil':
                return <HomeScreen navigateToTab={navigateToTab} />;
            case 'Saisie':
                return <SymptomsScreen />;
            case 'Historique':
                return <HistoryScreen />;
            case 'Education':
                return <EducationScreen />;
            case 'Parametres':
                return <SettingsScreen />;
            case 'Urgences':
                return <EmergencyScreen />;
            default:
                return <HomeScreen navigateToTab={navigateToTab} />;
        }
    };

    return (
        <View style={styles.container}>
            {/* Contenu principal */}
            <View style={styles.content}>
                {renderScreen()}
            </View>

            {/* Barre de navigation inférieure */}
            <View style={styles.tabBar}>
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.name;
                    return (
                        <TouchableOpacity
                            key={tab.name}
                            style={styles.tabItem}
                            onPress={() => setActiveTab(tab.name)}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.iconContainer, isActive && styles.iconContainerActive]}>
                                <Text style={[styles.tabIcon, isActive && styles.tabIconActive]}>
                                    {tab.icon}
                                </Text>
                            </View>
                            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                                {tab.label}
                            </Text>
                            {isActive && <View style={styles.activeIndicator} />}
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    content: {
        flex: 1,
    },
    tabBar: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
        paddingBottom: 8,
        paddingTop: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 10,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
        position: 'relative',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 4,
    },
    iconContainerActive: {
        backgroundColor: '#E8F8F7',
    },
    tabIcon: {
        fontSize: 22,
        opacity: 0.6,
    },
    tabIconActive: {
        opacity: 1,
    },
    tabLabel: {
        fontSize: 11,
        color: '#999999',
        fontWeight: '500',
    },
    tabLabelActive: {
        color: '#68D3C8',
        fontWeight: '600',
    },
    activeIndicator: {
        position: 'absolute',
        top: 0,
        width: 40,
        height: 3,
        backgroundColor: '#68D3C8',
        borderRadius: 2,
    },
});