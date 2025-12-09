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

const frequencies = [
    { id: 'once_morning', label: '1 fois/jour (matin)' },
    { id: 'once_evening', label: '1 fois/jour (soir)' },
    { id: 'twice_daily', label: '2 fois/jour (matin + soir)' },
    { id: 'three_times', label: '3 fois/jour' },
    { id: 'other', label: 'Autre' },
];

export default function TreatmentScreen({ navigation, registrationData }) {
    const [hasBaseTreatment, setHasBaseTreatment] = useState(null);
    const [baseTreatmentName, setBaseTreatmentName] = useState('');
    const [frequency, setFrequency] = useState('');
    const [otherFrequency, setOtherFrequency] = useState('');
    const [rescueMedicationName, setRescueMedicationName] = useState('');
    const [errors, setErrors] = useState({});

    const userType = registrationData?.userType;
    const isPatient = userType === 'asthma' || userType === 'bpco' || userType === 'both';

    const validateForm = () => {
        const newErrors = {};

        if (hasBaseTreatment === null) {
            newErrors.hasBaseTreatment = 'Veuillez indiquer si vous avez un traitement de fond';
        }

        if (hasBaseTreatment === true) {
            if (!baseTreatmentName.trim()) {
                newErrors.baseTreatmentName = 'Le nom du traitement est requis';
            }
            if (!frequency) {
                newErrors.frequency = 'La fréquence est requise';
            }
            if (frequency === 'other' && !otherFrequency.trim()) {
                newErrors.otherFrequency = 'Veuillez préciser la fréquence';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleContinue = () => {
        if (!validateForm()) {
            Alert.alert('Formulaire incomplet', 'Veuillez remplir tous les champs obligatoires.');
            return;
        }

        const treatmentData = {
            hasBaseTreatment,
            baseTreatmentName: hasBaseTreatment ? baseTreatmentName : '',
            frequency: hasBaseTreatment ? frequency : '',
            otherFrequency: hasBaseTreatment && frequency === 'other' ? otherFrequency : '',
            rescueMedicationName
        };

        console.log('✅ Traitement:', treatmentData);
        console.log('📦 Données complètes:', {
            ...registrationData,
            treatment: treatmentData
        });

        // Navigate to Disclaimer
        navigation.navigate('Disclaimer', {
            ...registrationData,
            treatment: treatmentData
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>💊 Traitement actuel</Text>
                    <Text style={styles.subtitle}>
                        Ces informations nous aident à suivre l'observance de votre traitement
                    </Text>
                </View>

                <View style={styles.form}>
                    {/* Has base treatment */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>
                            Avez-vous un traitement de fond ? <Text style={styles.required}>*</Text>
                        </Text>
                        <Text style={styles.sectionDescription}>
                            Le traitement de fond est un traitement quotidien pour contrôler votre maladie
                        </Text>

                        <View style={styles.radioGroup}>
                            <TouchableOpacity
                                style={[
                                    styles.radioButton,
                                    hasBaseTreatment === true && styles.radioButtonSelected
                                ]}
                                onPress={() => {
                                    setHasBaseTreatment(true);
                                    setErrors(prev => ({ ...prev, hasBaseTreatment: null }));
                                }}
                                activeOpacity={0.7}
                            >
                                <View style={[
                                    styles.radioCircle,
                                    hasBaseTreatment === true && styles.radioCircleSelected
                                ]}>
                                    {hasBaseTreatment === true && (
                                        <View style={styles.radioCircleInner} />
                                    )}
                                </View>
                                <Text style={styles.radioLabel}>Oui</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.radioButton,
                                    hasBaseTreatment === false && styles.radioButtonSelected
                                ]}
                                onPress={() => {
                                    setHasBaseTreatment(false);
                                    setBaseTreatmentName('');
                                    setFrequency('');
                                    setOtherFrequency('');
                                    setErrors(prev => ({ ...prev, hasBaseTreatment: null }));
                                }}
                                activeOpacity={0.7}
                            >
                                <View style={[
                                    styles.radioCircle,
                                    hasBaseTreatment === false && styles.radioCircleSelected
                                ]}>
                                    {hasBaseTreatment === false && (
                                        <View style={styles.radioCircleInner} />
                                    )}
                                </View>
                                <Text style={styles.radioLabel}>Non</Text>
                            </TouchableOpacity>
                        </View>

                        {errors.hasBaseTreatment && (
                            <Text style={styles.errorText}>{errors.hasBaseTreatment}</Text>
                        )}
                    </View>

                    {/* Base treatment details */}
                    {hasBaseTreatment === true && (
                        <>
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>
                                    Nom du traitement de fond <Text style={styles.required}>*</Text>
                                </Text>
                                <TextInput
                                    style={[styles.input, errors.baseTreatmentName && styles.inputError]}
                                    value={baseTreatmentName}
                                    onChangeText={(value) => {
                                        setBaseTreatmentName(value);
                                        setErrors(prev => ({ ...prev, baseTreatmentName: null }));
                                    }}
                                    placeholder="Ex: Seretide, Symbicort, Spiriva..."
                                    placeholderTextColor="#999"
                                />
                                {errors.baseTreatmentName && (
                                    <Text style={styles.errorText}>{errors.baseTreatmentName}</Text>
                                )}
                            </View>

                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>
                                    Fréquence de prise <Text style={styles.required}>*</Text>
                                </Text>

                                {frequencies.map((freq) => (
                                    <TouchableOpacity
                                        key={freq.id}
                                        style={[
                                            styles.frequencyCard,
                                            frequency === freq.id && styles.frequencyCardSelected
                                        ]}
                                        onPress={() => {
                                            setFrequency(freq.id);
                                            setErrors(prev => ({ ...prev, frequency: null }));
                                        }}
                                        activeOpacity={0.7}
                                    >
                                        <View style={[
                                            styles.radioCircle,
                                            frequency === freq.id && styles.radioCircleSelected
                                        ]}>
                                            {frequency === freq.id && (
                                                <View style={styles.radioCircleInner} />
                                            )}
                                        </View>
                                        <Text style={[
                                            styles.frequencyLabel,
                                            frequency === freq.id && styles.frequencyLabelSelected
                                        ]}>
                                            {freq.label}
                                        </Text>
                                    </TouchableOpacity>
                                ))}

                                {errors.frequency && (
                                    <Text style={styles.errorText}>{errors.frequency}</Text>
                                )}
                            </View>

                            {frequency === 'other' && (
                                <View style={styles.section}>
                                    <Text style={styles.sectionTitle}>
                                        Précisez la fréquence <Text style={styles.required}>*</Text>
                                    </Text>
                                    <TextInput
                                        style={[styles.input, errors.otherFrequency && styles.inputError]}
                                        value={otherFrequency}
                                        onChangeText={(value) => {
                                            setOtherFrequency(value);
                                            setErrors(prev => ({ ...prev, otherFrequency: null }));
                                        }}
                                        placeholder="Ex: Toutes les 12 heures"
                                        placeholderTextColor="#999"
                                    />
                                    {errors.otherFrequency && (
                                        <Text style={styles.errorText}>{errors.otherFrequency}</Text>
                                    )}
                                </View>
                            )}
                        </>
                    )}

                    {hasBaseTreatment === false && (
                        <View style={[styles.infoBox, styles.warningBox]}>
                            <Text style={styles.infoIcon}>⚠️</Text>
                            <Text style={styles.infoText}>
                                Si vous êtes diagnostiqué avec l'asthme ou la BPCO, un traitement de fond
                                est généralement recommandé. Consultez votre médecin si vous n'en avez pas.
                            </Text>
                        </View>
                    )}

                    {/* Rescue medication */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Médicament de secours</Text>
                        <Text style={styles.sectionDescription}>
                            Médicament à utiliser en cas de crise (optionnel)
                        </Text>
                        <TextInput
                            style={styles.input}
                            value={rescueMedicationName}
                            onChangeText={setRescueMedicationName}
                            placeholder="Ex: Ventoline, Salbutamol..."
                            placeholderTextColor="#999"
                        />
                    </View>

                    {/* Info box */}
                    <View style={styles.infoBox}>
                        <Text style={styles.infoIcon}>💡</Text>
                        <Text style={styles.infoText}>
                            L'application vous rappellera de prendre votre traitement de fond aux heures
                            définies et suivra l'utilisation de votre médicament de secours.
                        </Text>
                    </View>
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
        marginBottom: 8,
    },
    sectionDescription: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 12,
        lineHeight: 20,
    },
    required: {
        color: '#F44336',
    },
    radioGroup: {
        flexDirection: 'row',
        gap: 12,
    },
    radioButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    radioButtonSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    radioCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#CCCCCC',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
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
    radioLabel: {
        fontSize: 15,
        color: '#1A1A1A',
        fontWeight: '500',
    },
    frequencyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 14,
        marginBottom: 10,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        flexDirection: 'row',
        alignItems: 'center',
    },
    frequencyCardSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    frequencyLabel: {
        fontSize: 15,
        color: '#1A1A1A',
        marginLeft: 10,
    },
    frequencyLabelSelected: {
        fontWeight: '600',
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
    },
    warningBox: {
        backgroundColor: '#FFF3E0',
        borderLeftColor: '#FF9800',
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
