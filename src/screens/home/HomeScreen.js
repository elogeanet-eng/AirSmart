import React, { useContext, useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    ActivityIndicator,
} from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import { calculateRiskScore } from '../../utils/riskCalculator';

export default function HomeScreen({ navigateToTab }) {
    const { user, logout } = useContext(AuthContext);
    const [riskData, setRiskData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRiskScore();
    }, []);

    const loadRiskScore = async () => {
        try {
            setLoading(true);
            const risk = await calculateRiskScore();
            setRiskData(risk);
            console.log('📊 Score de risque chargé:', risk);
        } catch (error) {
            console.error('❌ Erreur lors du chargement du score:', error);
        } finally {
            setLoading(false);
        }
    };

    // Déterminer le style du cercle selon le niveau de risque
    const getRiskCircleStyle = () => {
        if (!riskData) return styles.riskLow;

        switch (riskData.level) {
            case 'critical':
                return styles.riskCritical;
            case 'high':
                return styles.riskHigh;
            case 'moderate':
                return styles.riskModerate;
            default:
                return styles.riskLow;
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Bonjour,</Text>
                        <Text style={styles.userName}>
                            {user?.personalInfo?.firstName || user?.firstName || 'Utilisateur'} 👋
                        </Text>
                    </View>
                    <TouchableOpacity style={styles.profileButton}>
                        <Text style={styles.profileIcon}>👤</Text>
                    </TouchableOpacity>
                </View>

                {/* Risk Score Card */}
                <View style={styles.riskCard}>
                    <View style={styles.riskHeader}>
                        <Text style={styles.riskTitle}>Score de risque du jour</Text>
                        <Text style={styles.riskDate}>
                            {new Date().toLocaleDateString('fr-FR', {
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long'
                            })}
                        </Text>
                    </View>

                    {loading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color="#68D3C8" />
                            <Text style={styles.loadingText}>Calcul en cours...</Text>
                        </View>
                    ) : (
                        <View style={styles.riskScoreContainer}>
                            <View style={[styles.riskCircle, getRiskCircleStyle()]}>
                                <Text style={[
                                    styles.riskScore,
                                    { color: riskData?.color || '#4CAF50' }
                                ]}>
                                    {riskData?.score || 0}
                                </Text>
                                <Text style={styles.riskScoreLabel}>/100</Text>
                            </View>
                            <View style={styles.riskInfo}>
                                <View style={[
                                    styles.riskBadge,
                                    { backgroundColor: riskData?.color || '#4CAF50' }
                                ]}>
                                    <Text style={styles.riskBadgeText}>
                                        {riskData?.icon || '🟢'} {riskData?.label || 'FAIBLE'}
                                    </Text>
                                </View>
                                <Text style={styles.riskMessage}>
                                    {riskData?.message || 'Aucune donnée disponible'}
                                </Text>
                            </View>
                        </View>
                    )}

                    {/* Recommendations */}
                    {riskData && riskData.recommendations && riskData.recommendations.length > 0 && (
                        <View style={[styles.recommendationsBox, { backgroundColor: riskData.bgColor }]}>
                            <Text style={styles.recommendationsTitle}>Recommandations :</Text>
                            {riskData.recommendations.slice(0, 3).map((rec, index) => (
                                <Text key={index} style={styles.recommendationText}>
                                    • {rec}
                                </Text>
                            ))}
                        </View>
                    )}
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Actions rapides</Text>

                    <TouchableOpacity style={styles.actionCard} onPress={() => navigateToTab && navigateToTab('Saisie')}>
                        <View style={styles.actionIcon}>
                            <Text style={styles.actionEmoji}>📝</Text>
                        </View>
                        <View style={styles.actionContent}>
                            <Text style={styles.actionTitle}>Saisir mes symptômes</Text>
                            <Text style={styles.actionSubtitle}>Enregistrez votre état du jour</Text>
                        </View>
                        <Text style={styles.actionArrow}>→</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionCard} onPress={() => navigateToTab && navigateToTab('Historique')}>
                        <View style={styles.actionIcon}>
                            <Text style={styles.actionEmoji}>📊</Text>
                        </View>
                        <View style={styles.actionContent}>
                            <Text style={styles.actionTitle}>Mon historique</Text>
                            <Text style={styles.actionSubtitle}>Consultez vos données</Text>
                        </View>
                        <Text style={styles.actionArrow}>→</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionCard} onPress={() => navigateToTab && navigateToTab('Education')}>
                        <View style={styles.actionIcon}>
                            <Text style={styles.actionEmoji}>📚</Text>
                        </View>
                        <View style={styles.actionContent}>
                            <Text style={styles.actionTitle}>Éducation</Text>
                            <Text style={styles.actionSubtitle}>Apprenez sur votre santé</Text>
                        </View>
                        <Text style={styles.actionArrow}>→</Text>
                    </TouchableOpacity>
                </View>

                {/* Weather Widget */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🌦️ Météo & Environnement</Text>

                    <View style={styles.weatherCard}>
                        <View style={styles.weatherInfo}>
                            <Text style={styles.weatherTemp}>28°C</Text>
                            <Text style={styles.weatherCity}>Abidjan</Text>
                        </View>
                        <View style={styles.weatherDetails}>
                            <View style={styles.weatherItem}>
                                <Text style={styles.weatherLabel}>Humidité</Text>
                                <Text style={styles.weatherValue}>75%</Text>
                            </View>
                            <View style={styles.weatherItem}>
                                <Text style={styles.weatherLabel}>Qualité air</Text>
                                <Text style={styles.weatherValue}>Bonne</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Emergency Button */}
                <TouchableOpacity style={styles.emergencyButton} onPress={() => navigateToTab && navigateToTab('Urgences')}>
                    <Text style={styles.emergencyIcon}>🚨</Text>
                    <Text style={styles.emergencyText}>Urgence</Text>
                </TouchableOpacity>

                {/* Reminder */}
                <View style={styles.reminderCard}>
                    <Text style={styles.reminderIcon}>🩺</Text>
                    <View style={styles.reminderContent}>
                        <Text style={styles.reminderTitle}>Rappel mensuel</Text>
                        <Text style={styles.reminderText}>
                            Prochain rendez-vous médecin dans 15 jours
                        </Text>
                    </View>
                </View>

                {/* Logout Button (temporary) */}
                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={logout}
                >
                    <Text style={styles.logoutText}>Se déconnecter</Text>
                </TouchableOpacity>

                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 16,
        backgroundColor: '#FFFFFF',
    },
    greeting: {
        fontSize: 16,
        color: '#666666',
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginTop: 4,
    },
    profileButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F0FAF9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileIcon: {
        fontSize: 24,
    },
    riskCard: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        marginTop: 20,
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    riskHeader: {
        marginBottom: 20,
    },
    riskTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    riskDate: {
        fontSize: 14,
        color: '#666666',
        textTransform: 'capitalize',
    },
    loadingContainer: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    loadingText: {
        marginTop: 12,
        fontSize: 14,
        color: '#666666',
    },
    riskScoreContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    riskCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 20,
        borderWidth: 4,
    },
    riskLow: {
        backgroundColor: '#E8F5E9',
        borderColor: '#4CAF50',
    },
    riskModerate: {
        backgroundColor: '#FFFDE7',
        borderColor: '#FFC107',
    },
    riskHigh: {
        backgroundColor: '#FFF3E0',
        borderColor: '#FF9800',
    },
    riskCritical: {
        backgroundColor: '#FFEBEE',
        borderColor: '#F44336',
    },
    riskScore: {
        fontSize: 36,
        fontWeight: 'bold',
    },
    riskScoreLabel: {
        fontSize: 14,
        color: '#666666',
    },
    riskInfo: {
        flex: 1,
    },
    riskBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        alignSelf: 'flex-start',
        marginBottom: 8,
    },
    riskBadgeText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    riskMessage: {
        fontSize: 14,
        color: '#1A1A1A',
        lineHeight: 20,
    },
    recommendationsBox: {
        marginTop: 16,
        padding: 12,
        borderRadius: 8,
    },
    recommendationsTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    recommendationText: {
        fontSize: 13,
        color: '#1A1A1A',
        lineHeight: 20,
        marginBottom: 4,
    },
    section: {
        marginTop: 24,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 12,
    },
    actionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    actionIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F0FAF9',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    actionEmoji: {
        fontSize: 24,
    },
    actionContent: {
        flex: 1,
    },
    actionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 2,
    },
    actionSubtitle: {
        fontSize: 13,
        color: '#666666',
    },
    actionArrow: {
        fontSize: 20,
        color: '#68D3C8',
    },
    weatherCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    weatherInfo: {
        flex: 1,
    },
    weatherTemp: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    weatherCity: {
        fontSize: 14,
        color: '#666666',
        marginTop: 4,
    },
    weatherDetails: {
        justifyContent: 'center',
    },
    weatherItem: {
        marginBottom: 8,
    },
    weatherLabel: {
        fontSize: 12,
        color: '#666666',
    },
    weatherValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    emergencyButton: {
        backgroundColor: '#F44336',
        marginHorizontal: 20,
        marginTop: 24,
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    emergencyIcon: {
        fontSize: 24,
        marginRight: 8,
    },
    emergencyText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    reminderCard: {
        backgroundColor: '#E3F2FD',
        marginHorizontal: 20,
        marginTop: 16,
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        borderLeftWidth: 4,
        borderLeftColor: '#2196F3',
    },
    reminderIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    reminderContent: {
        flex: 1,
    },
    reminderTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    reminderText: {
        fontSize: 13,
        color: '#666666',
        lineHeight: 18,
    },
    logoutButton: {
        marginHorizontal: 20,
        marginTop: 24,
        paddingVertical: 12,
        alignItems: 'center',
    },
    logoutText: {
        color: '#666666',
        fontSize: 14,
    },
});