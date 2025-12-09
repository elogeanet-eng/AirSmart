import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    TextInput,
    Alert,
    SafeAreaView,
} from 'react-native';

const smokingStatuses = [
    { id: 'never', label: 'Non-fumeur (jamais fumé)', icon: '🚭' },
    { id: 'former', label: 'Ancien fumeur', icon: '✅' },
    { id: 'current', label: 'Fumeur actif', icon: '🚬' },
];

const activitySymptoms = [
    { id: 'never', label: 'Jamais', icon: '😊' },
    { id: 'sometimes', label: 'Parfois (essoufflement léger)', icon: '😐' },
    { id: 'often', label: 'Souvent (gêne respiratoire)', icon: '😰' },
    { id: 'always', label: 'Toujours (crise d\'asthme à l\'effort)', icon: '😫' },
    { id: 'not_applicable', label: 'Non applicable (pas d\'activité)', icon: '🛋️' },
];

export default function LifestyleScreen({ navigation, registrationData }) {
    const [smokingStatus, setSmokingStatus] = useState('');
    const [yearsQuit, setYearsQuit] = useState('');
    const [cigarettesPerDay, setCigarettesPerDay] = useState('');
    const [smokingYears, setSmokingYears] = useState('');
    const [activitySymptom, setActivitySymptom] = useState('');
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!smokingStatus) {
            newErrors.smokingStatus = 'Veuillez sélectionner votre statut tabagique';
        }

        if (smokingStatus === 'current') {
            if (!cigarettesPerDay) {
                newErrors.cigarettesPerDay = 'Nombre de cigarettes requis';
            } else if (isNaN(cigarettesPerDay) || parseInt(cigarettesPerDay) < 0) {
                newErrors.cigarettesPerDay = 'Nombre invalide';
            }

            if (!smokingYears) {
                newErrors.smokingYears = 'Nombre d\'années requis';
            } else if (isNaN(smokingYears) || parseInt(smokingYears) < 0) {
                newErrors.smokingYears = 'Nombre invalide';
            }
        }

        if (!activitySymptom) {
            newErrors.activitySymptom = 'Veuillez sélectionner une option';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleContinue = () => {
        if (!validateForm()) {
            Alert.alert('Formulaire incomplet', 'Veuillez remplir tous les champs obligatoires.');
            return;
        }

        const lifestyleData = {
            smokingStatus,
            yearsQuit: smokingStatus === 'former' ? yearsQuit : '',
            cigarettesPerDay: smokingStatus === 'current' ? cigarettesPerDay : '',
            smokingYears: smokingStatus === 'current' ? smokingYears : '',
            activitySymptom
        };

        console.log('✅ Habitudes de vie:', lifestyleData);
        console.log('📦 Données complètes:', {
            ...registrationData,
            lifestyle: lifestyleData
        });

        // Navigate to Treatment screen
        const userType = registrationData?.userType;
        const isPatient = userType === 'asthma' || userType === 'bpco' || userType === 'both';

        if (isPatient) {
            navigation.navigate('Treatment', {
                ...registrationData,
                lifestyle: lifestyleData
            });
        } else {
            // Lambda users go directly to disclaimer
            navigation.navigate('Disclaimer', {
                ...registrationData,
                lifestyle: lifestyleData
            });
        }
    };

    const getRiskMessage = () => {
        if (smokingStatus === 'current') {
            return {
                icon: '⚠️',
                title: 'ATTENTION',
                message: 'Le tabagisme aggrave considérablement les maladies respiratoires. Nous vous recommandons fortement d\'arrêter de fumer. Parlez-en à votre médecin.',
                style: styles.dangerBox
            };
        }
        if (smokingStatus === 'former') {
            return {
                icon: '✅',
                title: 'BRAVO',
                message: 'Félicitations pour avoir arrêté de fumer ! C\'est un excellent pas pour votre santé respiratoire.',
                style: styles.successBox
            };
        }
        if (smokingStatus === 'never') {
            return {
                icon: '😊',
                title: 'EXCELLENT',
                message: 'Ne jamais avoir fumé est un atout majeur pour votre santé respiratoire. Continuez ainsi !',
                style: styles.successBox
            };
        }
        return null;
    };

    const riskMessage = getRiskMessage();

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>🚬 Habitudes de vie</Text>
                    <Text style={styles.subtitle}>
                        Ces informations nous aident à calculer votre risque respiratoire
                    </Text>
                </View>

                <View style={styles.form}>
                    {/* Smoking Status */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>
                            Statut tabagique <Text style={styles.required}>*</Text>
                        </Text>

                        {smokingStatuses.map((status) => (
                            <TouchableOpacity
                                key={status.id}
                                style={[
                                    styles.optionCard,
                                    smokingStatus === status.id && styles.optionCardSelected
                                ]}
                                onPress={() => {
                                    setSmokingStatus(status.id);
                                    setErrors(prev => ({ ...prev, smokingStatus: null }));
                                }}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.optionIcon}>{status.icon}</Text>
                                <Text style={[
                                    styles.optionLabel,
                                    smokingStatus === status.id && styles.optionLabelSelected
                                ]}>
                                    {status.label}
                                </Text>
                                <View style={[
                                    styles.radioCircle,
                                    smokingStatus === status.id && styles.radioCircleSelected
                                ]}>
                                    {smokingStatus === status.id && (
                                        <View style={styles.radioCircleInner} />
                                    )}
                                </View>
                            </TouchableOpacity>
                        ))}

                        {errors.smokingStatus && (
                            <Text style={styles.errorText}>{errors.smokingStatus}</Text>
                        )}
                    </View>

                    {/* Former smoker details */}
                    {smokingStatus === 'former' && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Arrêté depuis combien d'années ?</Text>
                            <Text style={styles.sectionDescription}>(Optionnel)</Text>
                            <TextInput
                                style={styles.input}
                                value={yearsQuit}
                                onChangeText={setYearsQuit}
                                placeholder="Nombre d'années"
                                placeholderTextColor="#999"
                                keyboardType="numeric"
                            />
                        </View>
                    )}

                    {/* Current smoker details */}
                    {smokingStatus === 'current' && (
                        <>
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>
                                    Nombre de cigarettes par jour <Text style={styles.required}>*</Text>
                                </Text>
                                <TextInput
                                    style={[styles.input, errors.cigarettesPerDay && styles.inputError]}
                                    value={cigarettesPerDay}
                                    onChangeText={(value) => {
                                        setCigarettesPerDay(value);
                                        setErrors(prev => ({ ...prev, cigarettesPerDay: null }));
                                    }}
                                    placeholder="Ex: 10"
                                    placeholderTextColor="#999"
                                    keyboardType="numeric"
                                />
                                {errors.cigarettesPerDay && (
                                    <Text style={styles.errorText}>{errors.cigarettesPerDay}</Text>
                                )}
                            </View>

                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>
                                    Depuis combien d'années fumez-vous ? <Text style={styles.required}>*</Text>
                                </Text>
                                <TextInput
                                    style={[styles.input, errors.smokingYears && styles.inputError]}
                                    value={smokingYears}
                                    onChangeText={(value) => {
                                        setSmokingYears(value);
                                        setErrors(prev => ({ ...prev, smokingYears: null }));
                                    }}
                                    placeholder="Ex: 5"
                                    placeholderTextColor="#999"
                                    keyboardType="numeric"
                                />
                                {errors.smokingYears && (
                                    <Text style={styles.errorText}>{errors.smokingYears}</Text>
                                )}
                            </View>
                        </>
                    )}

                    {/* Risk message */}
                    {riskMessage && (
                        <View style={[styles.infoBox, riskMessage.style]}>
                            <Text style={styles.infoIcon}>{riskMessage.icon}</Text>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.infoTitle}>{riskMessage.title}</Text>
                                <Text style={styles.infoText}>{riskMessage.message}</Text>
                            </View>
                        </View>
                    )}

                    {/* Activity symptoms */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>
                            L'activité physique déclenche-t-elle des symptômes respiratoires ?{' '}
                            <Text style={styles.required}>*</Text>
                        </Text>

                        {activitySymptoms.map((symptom) => (
                            <TouchableOpacity
                                key={symptom.id}
                                style={[
                                    styles.optionCard,
                                    activitySymptom === symptom.id && styles.optionCardSelected
                                ]}
                                onPress={() => {
                                    setActivitySymptom(symptom.id);
                                    setErrors(prev => ({ ...prev, activitySymptom: null }));
                                }}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.optionIcon}>{symptom.icon}</Text>
                                <Text style={[
                                    styles.optionLabel,
                                    activitySymptom === symptom.id && styles.optionLabelSelected
                                ]}>
                                    {symptom.label}
                                </Text>
                                <View style={[
                                    styles.radioCircle,
                                    activitySymptom === symptom.id && styles.radioCircleSelected
                                ]}>
                                    {activitySymptom === symptom.id && (
                                        <View style={styles.radioCircleInner} />
                                    )}
                                </View>
                            </TouchableOpacity>
                        ))}

                        {errors.activitySymptom && (
                            <Text style={styles.errorText}>{errors.activitySymptom}</Text>
                        )}
                    </View>

                    {activitySymptom === 'always' && (
                        <View style={[styles.infoBox, styles.warningBox]}>
                            <Text style={styles.infoIcon}>⚠️</Text>
                            <Text style={styles.infoText}>
                                Des crises systématiques à l'effort nécessitent une consultation médicale.
                                Un traitement préventif avant l'exercice peut être nécessaire.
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
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 12,
    },
    sectionDescription: {
        fontSize: 14,
        color: '#999',
        marginBottom: 8,
    },
    required: {
        color: '#F44336',
    },
    optionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        flexDirection: 'row',
        alignItems: 'center',
    },
    optionCardSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    optionIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    optionLabel: {
        flex: 1,
        fontSize: 15,
        color: '#1A1A1A',
    },
    optionLabelSelected: {
        fontWeight: '600',
    },
    radioCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#CCCCCC',
        alignItems: 'center',
        justifyContent: 'center',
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
    input: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: '#1A1A1A',
    },
    inputError: {
        borderColor: '#F44336',
        borderWidth: 2,
    },
    errorText: {
        fontSize: 12,
        color: '#F44336',
        marginTop: 4,
        marginLeft: 4,
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: '#E8F4FD',
        padding: 16,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#2196F3',
        marginBottom: 16,
    },
    warningBox: {
        backgroundColor: '#FFF3E0',
        borderLeftColor: '#FF9800',
    },
    dangerBox: {
        backgroundColor: '#FFEBEE',
        borderLeftColor: '#F44336',
    },
    successBox: {
        backgroundColor: '#E8F5E9',
        borderLeftColor: '#4CAF50',
    },
    infoIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    infoTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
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
