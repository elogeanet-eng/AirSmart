import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
    SafeAreaView,
} from 'react-native';

const crisisFrequencies = [
    { id: 'less_than_monthly', label: 'Moins d\'une fois par mois' },
    { id: '1_to_3_monthly', label: '1 à 3 fois par mois' },
    { id: 'weekly', label: '1 fois par semaine' },
    { id: 'several_weekly', label: 'Plusieurs fois par semaine' },
    { id: 'daily', label: 'Quotidiennement' },
    { id: 'no_crisis', label: 'Pas eu de crise depuis longtemps' },
];

export default function MedicalInfoScreen({ navigation, registrationData }) {
    const [crisisFrequency, setCrisisFrequency] = useState(null);
    const [error, setError] = useState('');

    const userType = registrationData?.userType;
    const isPatient = userType === 'asthma' || userType === 'bpco' || userType === 'both';

    const handleContinue = () => {
        if (isPatient && !crisisFrequency) {
            setError('Veuillez sélectionner la fréquence de vos crises');
            Alert.alert('Information requise', 'Veuillez sélectionner la fréquence de vos crises.');
            return;
        }

        console.log('✅ Informations médicales:', { crisisFrequency });
        console.log('📦 Données complètes:', {
            ...registrationData,
            medicalInfo: { crisisFrequency }
        });

        // Navigate to Allergies screen
        navigation.navigate('Allergies', {
            ...registrationData,
            medicalInfo: { crisisFrequency }
        });
    };

    const handleSkip = () => {
        console.log('⏭️ Section médicale ignorée (utilisateur lambda)');

        navigation.navigate('Allergies', {
            ...registrationData,
            medicalInfo: { skipped: true }
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>🏥 Informations médicales</Text>
                    <Text style={styles.subtitle}>
                        {isPatient
                            ? 'Ces informations nous aident à mieux suivre votre état de santé'
                            : 'Ces informations sont optionnelles pour votre profil'
                        }
                    </Text>
                </View>

                {!isPatient && (
                    <View style={styles.infoBox}>
                        <Text style={styles.infoIcon}>ℹ️</Text>
                        <Text style={styles.infoText}>
                            En tant qu'utilisateur lambda, vous pouvez ignorer cette section ou la remplir pour une prévention proactive.
                        </Text>
                    </View>
                )}

                <View style={styles.form}>
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>
                            Fréquence des crises {isPatient && <Text style={styles.required}>*</Text>}
                        </Text>
                        <Text style={styles.sectionDescription}>
                            {userType === 'asthma' || userType === 'both'
                                ? 'À quelle fréquence avez-vous des crises d\'asthme ?'
                                : userType === 'bpco'
                                    ? 'À quelle fréquence avez-vous des exacerbations de BPCO ?'
                                    : 'À quelle fréquence avez-vous des problèmes respiratoires ?'
                            }
                        </Text>

                        {crisisFrequencies.map((frequency) => (
                            <TouchableOpacity
                                key={frequency.id}
                                style={[
                                    styles.frequencyCard,
                                    crisisFrequency === frequency.id && styles.frequencyCardSelected
                                ]}
                                onPress={() => {
                                    setCrisisFrequency(frequency.id);
                                    setError('');
                                }}
                                activeOpacity={0.7}
                            >
                                <View style={styles.frequencyContent}>
                                    <View style={[
                                        styles.radioCircle,
                                        crisisFrequency === frequency.id && styles.radioCircleSelected
                                    ]}>
                                        {crisisFrequency === frequency.id && (
                                            <View style={styles.radioCircleInner} />
                                        )}
                                    </View>
                                    <Text style={[
                                        styles.frequencyLabel,
                                        crisisFrequency === frequency.id && styles.frequencyLabelSelected
                                    ]}>
                                        {frequency.label}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ))}

                        {error && <Text style={styles.errorText}>{error}</Text>}
                    </View>

                    {/* Info box based on selection */}
                    {crisisFrequency === 'daily' && (
                        <View style={[styles.infoBox, styles.warningBox]}>
                            <Text style={styles.infoIcon}>⚠️</Text>
                            <Text style={styles.infoText}>
                                Des crises quotidiennes nécessitent une consultation médicale urgente.
                                Assurez-vous d'avoir un suivi médical régulier.
                            </Text>
                        </View>
                    )}

                    {crisisFrequency === 'several_weekly' && (
                        <View style={[styles.infoBox, styles.warningBox]}>
                            <Text style={styles.infoIcon}>⚠️</Text>
                            <Text style={styles.infoText}>
                                Une fréquence élevée de crises indique un contrôle insuffisant.
                                Consultez votre médecin pour ajuster votre traitement.
                            </Text>
                        </View>
                    )}

                    {crisisFrequency === 'no_crisis' && (
                        <View style={[styles.infoBox, styles.successBox]}>
                            <Text style={styles.infoIcon}>✅</Text>
                            <Text style={styles.infoText}>
                                Excellent ! Continuez à suivre votre traitement et à éviter les déclencheurs.
                            </Text>
                        </View>
                    )}
                </View>

                <TouchableOpacity
                    style={styles.continueButton}
                    onPress={handleContinue}
                    activeOpacity={0.8}
                >
                    <Text style={styles.continueButtonText}>Continuer</Text>
                </TouchableOpacity>

                {!isPatient && (
                    <TouchableOpacity
                        style={styles.skipButton}
                        onPress={handleSkip}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.skipButtonText}>Passer cette section</Text>
                    </TouchableOpacity>
                )}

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
    form: {
        padding: 20,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    sectionDescription: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 16,
        lineHeight: 20,
    },
    required: {
        color: '#F44336',
    },
    frequencyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    frequencyCardSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    frequencyContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#CCCCCC',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    radioCircleSelected: {
        borderColor: '#68D3C8',
    },
    radioCircleInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#68D3C8',
    },
    frequencyLabel: {
        fontSize: 16,
        color: '#1A1A1A',
        flex: 1,
    },
    frequencyLabelSelected: {
        fontWeight: '600',
        color: '#1A1A1A',
    },
    errorText: {
        fontSize: 12,
        color: '#F44336',
        marginTop: 8,
        marginLeft: 4,
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: '#E8F4FD',
        padding: 16,
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#2196F3',
    },
    warningBox: {
        backgroundColor: '#FFF3E0',
        borderLeftColor: '#FF9800',
    },
    successBox: {
        backgroundColor: '#E8F5E9',
        borderLeftColor: '#4CAF50',
    },
    infoIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    infoText: {
        flex: 1,
        fontSize: 14,
        color: '#1A1A1A',
        lineHeight: 20,
    },
    continueButton: {
        backgroundColor: '#68D3C8',
        marginHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 12,
    },
    continueButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    skipButton: {
        backgroundColor: '#F5F7FA',
        marginHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    skipButtonText: {
        color: '#666666',
        fontSize: 16,
        fontWeight: '600',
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