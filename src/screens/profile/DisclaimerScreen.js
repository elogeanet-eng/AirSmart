import React, { useState, useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
    SafeAreaView,
} from 'react-native';
import { AuthContext } from '../../context/AuthContext';

export default function DisclaimerScreen({ navigation, registrationData }) {
    const [accepted, setAccepted] = useState(false);
    const { completeOnboarding } = useContext(AuthContext);

    const userType = registrationData?.userType;
    const isPatient = userType === 'asthma' || userType === 'bpco' || userType === 'both';

    const handleFinish = async () => {
        if (!accepted) {
            Alert.alert(
                'Acceptation requise',
                'Vous devez accepter les conditions pour continuer.'
            );
            return;
        }

        console.log('✅ Disclaimer accepté');
        console.log('📦 Données finales complètes:', {
            ...registrationData,
            disclaimerAccepted: true,
            acceptedAt: new Date().toISOString()
        });

        // Complete onboarding
        const result = await completeOnboarding({
            ...registrationData,
            disclaimerAccepted: true,
            acceptedAt: new Date().toISOString()
        });

        if (result.success) {
            console.log('🎉 Onboarding terminé avec succès !');
            // Navigation will be handled automatically by AuthContext
        } else {
            Alert.alert('Erreur', 'Une erreur est survenue. Veuillez réessayer.');
        }
    };

    const renderLambdaDisclaimer = () => (
        <View style={styles.disclaimerContainer}>
            <View style={styles.disclaimerHeader}>
                <Text style={styles.disclaimerIcon}>⚠️</Text>
                <Text style={styles.disclaimerTitle}>IMPORTANT</Text>
            </View>

            <View style={styles.disclaimerContent}>
                <Text style={styles.disclaimerText}>
                    Cette application propose :
                </Text>

                <View style={styles.bulletPoint}>
                    <Text style={styles.bulletIcon}>✅</Text>
                    <Text style={styles.bulletText}>
                        Une évaluation préventive de votre risque respiratoire
                    </Text>
                </View>

                <View style={styles.bulletPoint}>
                    <Text style={styles.bulletIcon}>✅</Text>
                    <Text style={styles.bulletText}>
                        Des conseils de prévention personnalisés
                    </Text>
                </View>

                <View style={styles.bulletPoint}>
                    <Text style={styles.bulletIcon}>✅</Text>
                    <Text style={styles.bulletText}>
                        Une sensibilisation aux maladies respiratoires
                    </Text>
                </View>

                <View style={styles.warningBox}>
                    <Text style={styles.warningTitle}>ELLE NE REMPLACE PAS un dépistage médical.</Text>
                    <Text style={styles.warningText}>
                        Si vous avez des symptômes respiratoires, consultez un médecin.
                    </Text>
                </View>
            </View>
        </View>
    );

    const renderPatientDisclaimer = () => (
        <View style={styles.disclaimerContainer}>
            <View style={[styles.disclaimerHeader, styles.disclaimerHeaderDanger]}>
                <Text style={styles.disclaimerIcon}>⚠️</Text>
                <Text style={styles.disclaimerTitle}>AVERTISSEMENT MÉDICAL</Text>
            </View>

            <View style={styles.disclaimerContent}>
                <Text style={styles.disclaimerText}>
                    Cette application est une <Text style={styles.bold}>AIDE</Text> à la gestion de votre maladie.
                </Text>

                <Text style={styles.sectionTitle}>ELLE NE REMPLACE PAS :</Text>

                <View style={styles.bulletPoint}>
                    <Text style={styles.bulletIconDanger}>❌</Text>
                    <Text style={styles.bulletText}>Un diagnostic médical</Text>
                </View>

                <View style={styles.bulletPoint}>
                    <Text style={styles.bulletIconDanger}>❌</Text>
                    <Text style={styles.bulletText}>Une consultation avec votre médecin</Text>
                </View>

                <View style={styles.bulletPoint}>
                    <Text style={styles.bulletIconDanger}>❌</Text>
                    <Text style={styles.bulletText}>Un avis médical personnalisé</Text>
                </View>

                <View style={styles.importantBox}>
                    <Text style={styles.importantIcon}>🩺</Text>
                    <Text style={styles.importantText}>
                        <Text style={styles.bold}>CONSULTEZ</Text> votre médecin{' '}
                        <Text style={styles.bold}>AU MOINS UNE FOIS PAR MOIS</Text>
                    </Text>
                </View>

                <View style={styles.emergencyBox}>
                    <Text style={styles.emergencyIcon}>🚨</Text>
                    <Text style={styles.emergencyText}>
                        En cas de crise sévère, appelez immédiatement le{' '}
                        <Text style={styles.bold}>185 (SAMU)</Text> ou le{' '}
                        <Text style={styles.bold}>180 (Pompiers)</Text>
                    </Text>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>📋 Conditions d'utilisation</Text>
                    <Text style={styles.subtitle}>
                        Veuillez lire attentivement avant de continuer
                    </Text>
                </View>

                <View style={styles.content}>
                    {isPatient ? renderPatientDisclaimer() : renderLambdaDisclaimer()}

                    {/* Privacy notice */}
                    <View style={styles.privacyBox}>
                        <Text style={styles.privacyIcon}>🔒</Text>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.privacyTitle}>Confidentialité</Text>
                            <Text style={styles.privacyText}>
                                Vos données de santé sont strictement confidentielles et sécurisées.
                                Elles ne seront jamais partagées sans votre consentement explicite.
                            </Text>
                        </View>
                    </View>

                    {/* Acceptance checkbox */}
                    <TouchableOpacity
                        style={[
                            styles.acceptanceCard,
                            accepted && styles.acceptanceCardSelected
                        ]}
                        onPress={() => setAccepted(!accepted)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.checkbox}>
                            {accepted && <Text style={styles.checkmark}>✓</Text>}
                        </View>
                        <Text style={styles.acceptanceText}>
                            J'ai compris et j'accepte les conditions d'utilisation
                        </Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={[
                        styles.finishButton,
                        !accepted && styles.finishButtonDisabled
                    ]}
                    onPress={handleFinish}
                    disabled={!accepted}
                    activeOpacity={0.8}
                >
                    <Text style={styles.finishButtonText}>Terminer l'inscription</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backButtonText}>← Retour</Text>
                </TouchableOpacity>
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
        paddingHorizontal: 20,
        paddingTop: 40,
        paddingBottom: 20,
        backgroundColor: '#FFFFFF',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#666666',
        lineHeight: 22,
    },
    content: {
        padding: 20,
    },
    disclaimerContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 20,
        borderWidth: 2,
        borderColor: '#FF9800',
    },
    disclaimerHeader: {
        backgroundColor: '#FFF3E0',
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: '#FF9800',
    },
    disclaimerHeaderDanger: {
        backgroundColor: '#FFEBEE',
        borderBottomColor: '#F44336',
    },
    disclaimerIcon: {
        fontSize: 28,
        marginRight: 12,
    },
    disclaimerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    disclaimerContent: {
        padding: 20,
    },
    disclaimerText: {
        fontSize: 15,
        color: '#1A1A1A',
        lineHeight: 22,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 12,
        marginTop: 8,
    },
    bulletPoint: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    bulletIcon: {
        fontSize: 18,
        marginRight: 10,
        marginTop: 2,
    },
    bulletIconDanger: {
        fontSize: 18,
        marginRight: 10,
        marginTop: 2,
    },
    bulletText: {
        flex: 1,
        fontSize: 15,
        color: '#1A1A1A',
        lineHeight: 22,
    },
    bold: {
        fontWeight: 'bold',
    },
    warningBox: {
        backgroundColor: '#FFF3E0',
        padding: 16,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#FF9800',
        marginTop: 16,
    },
    warningTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    warningText: {
        fontSize: 14,
        color: '#1A1A1A',
        lineHeight: 20,
    },
    importantBox: {
        backgroundColor: '#E3F2FD',
        padding: 16,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#2196F3',
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    importantIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    importantText: {
        flex: 1,
        fontSize: 15,
        color: '#1A1A1A',
        lineHeight: 22,
    },
    emergencyBox: {
        backgroundColor: '#FFEBEE',
        padding: 16,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#F44336',
        marginTop: 12,
        flexDirection: 'row',
        alignItems: 'center',
    },
    emergencyIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    emergencyText: {
        flex: 1,
        fontSize: 15,
        color: '#1A1A1A',
        lineHeight: 22,
    },
    privacyBox: {
        backgroundColor: '#E8F5E9',
        padding: 16,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#4CAF50',
        marginBottom: 20,
        flexDirection: 'row',
    },
    privacyIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    privacyTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    privacyText: {
        fontSize: 14,
        color: '#1A1A1A',
        lineHeight: 20,
    },
    acceptanceCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        flexDirection: 'row',
        alignItems: 'center',
    },
    acceptanceCardSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    checkbox: {
        width: 28,
        height: 28,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: '#68D3C8',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        marginRight: 12,
    },
    checkmark: {
        fontSize: 18,
        color: '#68D3C8',
        fontWeight: 'bold',
    },
    acceptanceText: {
        flex: 1,
        fontSize: 15,
        color: '#1A1A1A',
        fontWeight: '500',
        lineHeight: 22,
    },
    finishButton: {
        backgroundColor: '#68D3C8',
        marginHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 12,
    },
    finishButtonDisabled: {
        backgroundColor: '#CCCCCC',
    },
    finishButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    backButton: {
        marginHorizontal: 20,
        paddingVertical: 16,
        alignItems: 'center',
        marginBottom: 40,
    },
    backButtonText: {
        color: '#666666',
        fontSize: 16,
    },
});
