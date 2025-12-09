import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    TextInput,
    SafeAreaView,
} from 'react-native';

const commonAllergies = [
    { id: 'pollen', label: 'Pollen', icon: '🌸' },
    { id: 'dust', label: 'Poussière', icon: '💨' },
    { id: 'smoke', label: 'Fumée', icon: '🚬' },
    { id: 'pollution', label: 'Pollution atmosphérique', icon: '🏭' },
    { id: 'animals', label: 'Animaux (chats, chiens)', icon: '🐕' },
    { id: 'perfumes', label: 'Parfums, produits ménagers', icon: '🧴' },
    { id: 'food', label: 'Aliments', icon: '🍽️' },
    { id: 'mold', label: 'Moisissures', icon: '🍄' },
];

export default function AllergiesScreen({ navigation, registrationData }) {
    const [selectedAllergies, setSelectedAllergies] = useState([]);
    const [foodAllergies, setFoodAllergies] = useState('');
    const [otherAllergies, setOtherAllergies] = useState('');
    const [noAllergies, setNoAllergies] = useState(false);

    const toggleAllergy = (allergyId) => {
        if (noAllergies) {
            setNoAllergies(false);
        }

        setSelectedAllergies(prev => {
            if (prev.includes(allergyId)) {
                return prev.filter(id => id !== allergyId);
            } else {
                return [...prev, allergyId];
            }
        });
    };

    const handleNoAllergies = () => {
        setNoAllergies(!noAllergies);
        if (!noAllergies) {
            setSelectedAllergies([]);
            setFoodAllergies('');
            setOtherAllergies('');
        }
    };

    const handleContinue = () => {
        const allergiesData = {
            selectedAllergies,
            foodAllergies: selectedAllergies.includes('food') ? foodAllergies : '',
            otherAllergies,
            noAllergies
        };

        console.log('✅ Allergies:', allergiesData);
        console.log('📦 Données complètes:', {
            ...registrationData,
            allergies: allergiesData
        });

        // Navigate to Lifestyle screen
        navigation.navigate('Lifestyle', {
            ...registrationData,
            allergies: allergiesData
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>🤧 Allergies connues</Text>
                    <Text style={styles.subtitle}>
                        Sélectionnez les allergies qui vous concernent
                    </Text>
                </View>

                <View style={styles.form}>
                    {/* No allergies checkbox */}
                    <TouchableOpacity
                        style={[
                            styles.noAllergyCard,
                            noAllergies && styles.noAllergyCardSelected
                        ]}
                        onPress={handleNoAllergies}
                        activeOpacity={0.7}
                    >
                        <View style={styles.checkbox}>
                            {noAllergies && <Text style={styles.checkmark}>✓</Text>}
                        </View>
                        <Text style={[
                            styles.noAllergyText,
                            noAllergies && styles.noAllergyTextSelected
                        ]}>
                            Aucune allergie connue
                        </Text>
                    </TouchableOpacity>

                    {/* Common allergies */}
                    {!noAllergies && (
                        <>
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Allergies courantes</Text>
                                <View style={styles.allergiesGrid}>
                                    {commonAllergies.map((allergy) => (
                                        <TouchableOpacity
                                            key={allergy.id}
                                            style={[
                                                styles.allergyCard,
                                                selectedAllergies.includes(allergy.id) && styles.allergyCardSelected
                                            ]}
                                            onPress={() => toggleAllergy(allergy.id)}
                                            activeOpacity={0.7}
                                        >
                                            <Text style={styles.allergyIcon}>{allergy.icon}</Text>
                                            <Text style={[
                                                styles.allergyLabel,
                                                selectedAllergies.includes(allergy.id) && styles.allergyLabelSelected
                                            ]}>
                                                {allergy.label}
                                            </Text>
                                            <View style={styles.checkbox}>
                                                {selectedAllergies.includes(allergy.id) && (
                                                    <Text style={styles.checkmark}>✓</Text>
                                                )}
                                            </View>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            {/* Food allergies details */}
                            {selectedAllergies.includes('food') && (
                                <View style={styles.section}>
                                    <Text style={styles.sectionTitle}>Précisez les aliments</Text>
                                    <TextInput
                                        style={styles.textArea}
                                        value={foodAllergies}
                                        onChangeText={setFoodAllergies}
                                        placeholder="Ex: Arachides, fruits de mer, lait..."
                                        placeholderTextColor="#999"
                                        multiline
                                        numberOfLines={3}
                                        textAlignVertical="top"
                                    />
                                </View>
                            )}

                            {/* Other allergies */}
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Autres allergies</Text>
                                <Text style={styles.sectionDescription}>
                                    Mentionnez toute autre allergie non listée ci-dessus
                                </Text>
                                <TextInput
                                    style={styles.textArea}
                                    value={otherAllergies}
                                    onChangeText={setOtherAllergies}
                                    placeholder="Décrivez vos autres allergies..."
                                    placeholderTextColor="#999"
                                    multiline
                                    numberOfLines={3}
                                    textAlignVertical="top"
                                />
                            </View>
                        </>
                    )}

                    {/* Info box */}
                    <View style={styles.infoBox}>
                        <Text style={styles.infoIcon}>💡</Text>
                        <Text style={styles.infoText}>
                            Ces informations nous aident à identifier les déclencheurs potentiels
                            de vos symptômes respiratoires et à personnaliser vos alertes.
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
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 12,
    },
    sectionDescription: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 12,
        lineHeight: 20,
    },
    noAllergyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 24,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        flexDirection: 'row',
        alignItems: 'center',
    },
    noAllergyCardSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    noAllergyText: {
        fontSize: 16,
        color: '#1A1A1A',
        fontWeight: '500',
        marginLeft: 12,
    },
    noAllergyTextSelected: {
        fontWeight: '600',
    },
    allergiesGrid: {
        gap: 12,
    },
    allergyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        flexDirection: 'row',
        alignItems: 'center',
    },
    allergyCardSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    allergyIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    allergyLabel: {
        flex: 1,
        fontSize: 15,
        color: '#1A1A1A',
    },
    allergyLabelSelected: {
        fontWeight: '600',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: '#68D3C8',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
    },
    checkmark: {
        fontSize: 16,
        color: '#68D3C8',
        fontWeight: 'bold',
    },
    textArea: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 15,
        color: '#1A1A1A',
        minHeight: 80,
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: '#E8F4FD',
        padding: 16,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#2196F3',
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
