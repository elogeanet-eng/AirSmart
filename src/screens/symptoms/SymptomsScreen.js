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
import AsyncStorage from '@react-native-async-storage/async-storage';

const SYMPTOMS = [
    { id: 'cough', label: 'Toux', icon: '😊', type: 'Sèche' },
    { id: 'breathlessness', label: 'Essoufflement', icon: '🫁' },
    { id: 'wheezing', label: 'Sifflements respiratoires', icon: '🎵' },
    { id: 'chestTightness', label: 'Oppression thoracique', icon: '😰' },
];

const ACTIVITY_LEVELS = [
    { id: 'rest', label: 'Repos', icon: '🛋️' },
    { id: 'light', label: 'Activité légère', icon: '🚶' },
    { id: 'normal', label: 'Activité normale', icon: '🏃' },
    { id: 'sport', label: 'Sport', icon: '⚽' },
];

const ENVIRONMENTS = [
    { id: 'home', label: 'Maison', icon: '🏠' },
    { id: 'work', label: 'Travail', icon: '🏢' },
    { id: 'outdoor', label: 'Extérieur', icon: '🌳' },
    { id: 'transport', label: 'Transport', icon: '🚗' },
];

const EXPOSURES = [
    { id: 'smoke', label: 'Fumée', icon: '🚬' },
    { id: 'dust', label: 'Poussière', icon: '💨' },
    { id: 'pollution', label: 'Pollution', icon: '🏭' },
    { id: 'chemicals', label: 'Produits chimiques', icon: '🧪' },
    { id: 'none', label: 'Rien de particulier', icon: '✅' },
];

export default function SymptomsScreen() {
    const [symptoms, setSymptoms] = useState({
        cough: 0,
        coughType: 'Sèche',
        breathlessness: 0,
        breathlessnessWhen: 'Au repos',
        wheezing: 0,
        chestTightness: 0,
    });

    const [nightWakeups, setNightWakeups] = useState('0');
    const [wakeupReason, setWakeupReason] = useState('');
    const [rescueMedication, setRescueMedication] = useState('0');
    const [peakFlow, setPeakFlow] = useState('');
    const [spO2, setSpO2] = useState('');
    const [activityLevel, setActivityLevel] = useState('');
    const [environment, setEnvironment] = useState('');
    const [exposures, setExposures] = useState([]);
    const [hasFever, setHasFever] = useState(false);
    const [temperature, setTemperature] = useState('');
    const [otherSymptoms, setOtherSymptoms] = useState([]);
    const [notes, setNotes] = useState('');

    const updateSymptom = (symptomId, value) => {
        setSymptoms(prev => ({ ...prev, [symptomId]: value }));
    };

    const toggleExposure = (exposureId) => {
        if (exposureId === 'none') {
            setExposures(['none']);
        } else {
            setExposures(prev => {
                const filtered = prev.filter(e => e !== 'none');
                if (filtered.includes(exposureId)) {
                    return filtered.filter(e => e !== exposureId);
                } else {
                    return [...filtered, exposureId];
                }
            });
        }
    };

    const toggleOtherSymptom = (symptom) => {
        setOtherSymptoms(prev => {
            if (prev.includes(symptom)) {
                return prev.filter(s => s !== symptom);
            } else {
                return [...prev, symptom];
            }
        });
    };

    const handleSave = async () => {
        // Validation
        if (!activityLevel) {
            Alert.alert('Champ requis', 'Veuillez sélectionner votre niveau d\'activité');
            return;
        }

        if (!environment) {
            Alert.alert('Champ requis', 'Veuillez sélectionner votre environnement');
            return;
        }

        if (exposures.length === 0) {
            Alert.alert('Champ requis', 'Veuillez sélectionner vos expositions');
            return;
        }

        // Alerte si utilisation excessive du médicament de secours
        if (parseInt(rescueMedication) >= 4) {
            Alert.alert(
                '⚠️ Attention',
                'Vous avez utilisé votre médicament de secours 4 fois ou plus aujourd\'hui. Consultez un médecin rapidement.',
                [{ text: 'OK' }]
            );
        }

        // Alerte si SpO2 bas
        if (spO2 && parseInt(spO2) < 90) {
            Alert.alert(
                '🚨 URGENCE',
                'Votre saturation en oxygène est trop basse. Allez IMMÉDIATEMENT aux urgences !',
                [{ text: 'OK' }]
            );
        }

        const dailyData = {
            date: new Date().toISOString(),
            symptoms,
            nightWakeups: parseInt(nightWakeups),
            wakeupReason,
            rescueMedication: parseInt(rescueMedication),
            peakFlow: peakFlow ? parseInt(peakFlow) : null,
            spO2: spO2 ? parseInt(spO2) : null,
            activityLevel,
            environment,
            exposures,
            hasFever,
            temperature: temperature ? parseFloat(temperature) : null,
            otherSymptoms,
            notes,
        };

        try {
            // Récupérer l'historique existant
            const existingData = await AsyncStorage.getItem('symptomsHistory');
            const history = existingData ? JSON.parse(existingData) : [];

            // Ajouter la nouvelle entrée
            history.push(dailyData);

            // Sauvegarder
            await AsyncStorage.setItem('symptomsHistory', JSON.stringify(history));

            console.log('✅ Symptômes sauvegardés:', dailyData);

            Alert.alert(
                '✅ Sauvegardé',
                'Vos symptômes du jour ont été enregistrés avec succès !',
                [
                    {
                        text: 'OK',
                        onPress: () => {
                            // Réinitialiser le formulaire
                            resetForm();
                        }
                    }
                ]
            );
        } catch (error) {
            console.error('❌ Erreur lors de la sauvegarde:', error);
            Alert.alert('Erreur', 'Impossible de sauvegarder vos données. Veuillez réessayer.');
        }
    };

    const resetForm = () => {
        setSymptoms({
            cough: 0,
            coughType: 'Sèche',
            breathlessness: 0,
            breathlessnessWhen: 'Au repos',
            wheezing: 0,
            chestTightness: 0,
        });
        setNightWakeups('0');
        setWakeupReason('');
        setRescueMedication('0');
        setPeakFlow('');
        setSpO2('');
        setActivityLevel('');
        setEnvironment('');
        setExposures([]);
        setHasFever(false);
        setTemperature('');
        setOtherSymptoms([]);
        setNotes('');
    };

    const renderSymptomSlider = (symptom) => (
        <View key={symptom.id} style={styles.symptomContainer}>
            <View style={styles.symptomHeader}>
                <Text style={styles.symptomLabel}>{symptom.icon} {symptom.label}</Text>
                <Text style={styles.symptomValue}>{symptoms[symptom.id]}/10</Text>
            </View>

            <View style={styles.sliderContainer}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value) => (
                    <TouchableOpacity
                        key={value}
                        style={[
                            styles.sliderDot,
                            symptoms[symptom.id] >= value && styles.sliderDotActive,
                            symptoms[symptom.id] >= 7 && value <= symptoms[symptom.id] && styles.sliderDotDanger,
                        ]}
                        onPress={() => updateSymptom(symptom.id, value)}
                    />
                ))}
            </View>

            <View style={styles.sliderLabels}>
                <Text style={styles.sliderLabelText}>Aucun</Text>
                <Text style={styles.sliderLabelText}>Très important</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>📝 Saisie quotidienne</Text>
                    <Text style={styles.subtitle}>
                        {new Date().toLocaleDateString('fr-FR', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long'
                        })}
                    </Text>
                </View>

                <View style={styles.content}>
                    {/* Symptômes respiratoires */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Symptômes respiratoires</Text>
                        {SYMPTOMS.map(symptom => renderSymptomSlider(symptom))}
                    </View>

                    {/* Type de toux */}
                    {symptoms.cough > 0 && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Type de toux</Text>
                            <View style={styles.radioGroup}>
                                {['Sèche', 'Grasse'].map(type => (
                                    <TouchableOpacity
                                        key={type}
                                        style={[
                                            styles.radioButton,
                                            symptoms.coughType === type && styles.radioButtonSelected
                                        ]}
                                        onPress={() => updateSymptom('coughType', type)}
                                    >
                                        <Text style={styles.radioLabel}>{type}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Moment de l'essoufflement */}
                    {symptoms.breathlessness > 0 && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Moment de l'essoufflement</Text>
                            <View style={styles.radioGroup}>
                                {['Au repos', 'À l\'effort léger', 'Effort modéré'].map(when => (
                                    <TouchableOpacity
                                        key={when}
                                        style={[
                                            styles.radioButton,
                                            symptoms.breathlessnessWhen === when && styles.radioButtonSelected
                                        ]}
                                        onPress={() => updateSymptom('breathlessnessWhen', when)}
                                    >
                                        <Text style={styles.radioLabel}>{when}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Réveils nocturnes */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>😴 Réveils nocturnes</Text>
                        <Text style={styles.sectionDescription}>
                            Combien de fois vous êtes-vous réveillé cette nuit ?
                        </Text>
                        <View style={styles.numberSelector}>
                            {['0', '1', '2', '3+'].map(num => (
                                <TouchableOpacity
                                    key={num}
                                    style={[
                                        styles.numberButton,
                                        nightWakeups === num && styles.numberButtonSelected
                                    ]}
                                    onPress={() => setNightWakeups(num)}
                                >
                                    <Text style={[
                                        styles.numberButtonText,
                                        nightWakeups === num && styles.numberButtonTextSelected
                                    ]}>
                                        {num}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {nightWakeups !== '0' && (
                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Raison du réveil</Text>
                                <View style={styles.chipGroup}>
                                    {['Toux', 'Essoufflement', 'Autre'].map(reason => (
                                        <TouchableOpacity
                                            key={reason}
                                            style={[
                                                styles.chip,
                                                wakeupReason === reason && styles.chipSelected
                                            ]}
                                            onPress={() => setWakeupReason(reason)}
                                        >
                                            <Text style={[
                                                styles.chipText,
                                                wakeupReason === reason && styles.chipTextSelected
                                            ]}>
                                                {reason}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>
                        )}
                    </View>

                    {/* Utilisation médicaments */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>💨 Médicament de secours</Text>
                        <Text style={styles.sectionDescription}>
                            Nombre de prises aujourd'hui
                        </Text>
                        <View style={styles.numberSelector}>
                            {['0', '1', '2', '3', '4+'].map(num => (
                                <TouchableOpacity
                                    key={num}
                                    style={[
                                        styles.numberButton,
                                        rescueMedication === num && styles.numberButtonSelected
                                    ]}
                                    onPress={() => setRescueMedication(num)}
                                >
                                    <Text style={[
                                        styles.numberButtonText,
                                        rescueMedication === num && styles.numberButtonTextSelected
                                    ]}>
                                        {num}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Mesures objectives (optionnel) */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>📏 Mesures objectives (optionnel)</Text>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Débit Expiratoire de Pointe (L/min)</Text>
                            <TextInput
                                style={styles.input}
                                value={peakFlow}
                                onChangeText={setPeakFlow}
                                placeholder="Ex: 450"
                                placeholderTextColor="#999"
                                keyboardType="numeric"
                            />
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Saturation en oxygène SpO2 (%)</Text>
                            <TextInput
                                style={styles.input}
                                value={spO2}
                                onChangeText={setSpO2}
                                placeholder="Ex: 98"
                                placeholderTextColor="#999"
                                keyboardType="numeric"
                            />
                        </View>
                    </View>

                    {/* Activités du jour */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🚶 Niveau d'activité</Text>
                        <View style={styles.gridContainer}>
                            {ACTIVITY_LEVELS.map(activity => (
                                <TouchableOpacity
                                    key={activity.id}
                                    style={[
                                        styles.gridItem,
                                        activityLevel === activity.id && styles.gridItemSelected
                                    ]}
                                    onPress={() => setActivityLevel(activity.id)}
                                >
                                    <Text style={styles.gridIcon}>{activity.icon}</Text>
                                    <Text style={styles.gridLabel}>{activity.label}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Environnement */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🏠 Environnement</Text>
                        <View style={styles.gridContainer}>
                            {ENVIRONMENTS.map(env => (
                                <TouchableOpacity
                                    key={env.id}
                                    style={[
                                        styles.gridItem,
                                        environment === env.id && styles.gridItemSelected
                                    ]}
                                    onPress={() => setEnvironment(env.id)}
                                >
                                    <Text style={styles.gridIcon}>{env.icon}</Text>
                                    <Text style={styles.gridLabel}>{env.label}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Exposition */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🚭 Exposition à</Text>
                        <View style={styles.chipGroup}>
                            {EXPOSURES.map(exposure => (
                                <TouchableOpacity
                                    key={exposure.id}
                                    style={[
                                        styles.chip,
                                        exposures.includes(exposure.id) && styles.chipSelected
                                    ]}
                                    onPress={() => toggleExposure(exposure.id)}
                                >
                                    <Text style={styles.chipIcon}>{exposure.icon}</Text>
                                    <Text style={[
                                        styles.chipText,
                                        exposures.includes(exposure.id) && styles.chipTextSelected
                                    ]}>
                                        {exposure.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* État général */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🤒 État général</Text>

                        <TouchableOpacity
                            style={[
                                styles.checkboxCard,
                                hasFever && styles.checkboxCardSelected
                            ]}
                            onPress={() => setHasFever(!hasFever)}
                        >
                            <View style={styles.checkbox}>
                                {hasFever && <Text style={styles.checkmark}>✓</Text>}
                            </View>
                            <Text style={styles.checkboxLabel}>Fièvre</Text>
                        </TouchableOpacity>

                        {hasFever && (
                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Température (°C)</Text>
                                <TextInput
                                    style={styles.input}
                                    value={temperature}
                                    onChangeText={setTemperature}
                                    placeholder="Ex: 38.5"
                                    placeholderTextColor="#999"
                                    keyboardType="decimal-pad"
                                />
                            </View>
                        )}

                        <Text style={styles.inputLabel}>Autres symptômes</Text>
                        <View style={styles.chipGroup}>
                            {['Rhume', 'Mal de gorge', 'Fatigue'].map(symptom => (
                                <TouchableOpacity
                                    key={symptom}
                                    style={[
                                        styles.chip,
                                        otherSymptoms.includes(symptom) && styles.chipSelected
                                    ]}
                                    onPress={() => toggleOtherSymptom(symptom)}
                                >
                                    <Text style={[
                                        styles.chipText,
                                        otherSymptoms.includes(symptom) && styles.chipTextSelected
                                    ]}>
                                        {symptom}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Notes libres */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>📝 Notes (optionnel)</Text>
                        <TextInput
                            style={styles.textArea}
                            value={notes}
                            onChangeText={setNotes}
                            placeholder="Aujourd'hui j'ai remarqué que..."
                            placeholderTextColor="#999"
                            multiline
                            numberOfLines={4}
                            textAlignVertical="top"
                        />
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.saveButton}
                    onPress={handleSave}
                    activeOpacity={0.8}
                >
                    <Text style={styles.saveButtonText}>💾 Enregistrer</Text>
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
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 16,
        backgroundColor: '#FFFFFF',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: '#666666',
        textTransform: 'capitalize',
    },
    content: {
        padding: 20,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 12,
    },
    sectionDescription: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 12,
    },
    symptomContainer: {
        marginBottom: 24,
    },
    symptomHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    symptomLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    symptomValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#68D3C8',
    },
    sliderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    sliderDot: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#E0E0E0',
    },
    sliderDotActive: {
        backgroundColor: '#68D3C8',
    },
    sliderDotDanger: {
        backgroundColor: '#F44336',
    },
    sliderLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    sliderLabelText: {
        fontSize: 12,
        color: '#999',
    },
    radioGroup: {
        flexDirection: 'row',
        gap: 12,
    },
    radioButton: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
    },
    radioButtonSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    radioLabel: {
        fontSize: 14,
        color: '#1A1A1A',
        fontWeight: '500',
    },
    numberSelector: {
        flexDirection: 'row',
        gap: 12,
    },
    numberButton: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
    },
    numberButtonSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#68D3C8',
    },
    numberButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    numberButtonTextSelected: {
        color: '#FFFFFF',
    },
    inputContainer: {
        marginTop: 16,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        color: '#1A1A1A',
    },
    chipGroup: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        backgroundColor: '#FFFFFF',
    },
    chipSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#68D3C8',
    },
    chipIcon: {
        fontSize: 16,
        marginRight: 6,
    },
    chipText: {
        fontSize: 14,
        color: '#1A1A1A',
    },
    chipTextSelected: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    gridItem: {
        width: '47%',
        paddingVertical: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
    },
    gridItemSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    gridIcon: {
        fontSize: 32,
        marginBottom: 8,
    },
    gridLabel: {
        fontSize: 14,
        color: '#1A1A1A',
        fontWeight: '500',
    },
    checkboxCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        padding: 16,
        marginBottom: 12,
    },
    checkboxCardSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: '#68D3C8',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    checkmark: {
        fontSize: 16,
        color: '#68D3C8',
        fontWeight: 'bold',
    },
    checkboxLabel: {
        fontSize: 16,
        color: '#1A1A1A',
        fontWeight: '500',
    },
    textArea: {
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 15,
        color: '#1A1A1A',
        minHeight: 100,
    },
    saveButton: {
        backgroundColor: '#68D3C8',
        marginHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
