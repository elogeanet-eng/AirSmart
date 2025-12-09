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

const cities = [
    'Abidjan',
    'Bouaké',
    'Yamoussoukro',
    'San-Pédro',
    'Daloa',
    'Korhogo',
    'Man',
    'Gagnoa',
    'Divo',
    'Abengourou',
    'Autre'
];

const abidjanDistricts = [
    'Cocody',
    'Plateau',
    'Yopougon',
    'Abobo',
    'Adjamé',
    'Treichville',
    'Marcory',
    'Port-Bouët',
    'Attécoubé',
    'Koumassi',
    'Autre'
];

const relationships = [
    'Conjoint(e)',
    'Parent',
    'Frère/Sœur',
    'Ami(e)',
    'Autre'
];

export default function PersonalInfoScreen({ navigation, registrationData }) {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        birthDate: '',
        gender: '',
        city: '',
        district: '',
        otherCity: '',
        otherDistrict: '',
        phone: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        emergencyContactRelation: '',
    });

    const [errors, setErrors] = useState({});

    const updateField = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: null }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) newErrors.firstName = 'Le prénom est requis';
        if (!formData.lastName.trim()) newErrors.lastName = 'Le nom est requis';

        // Validate birth date (format DD/MM/YYYY)
        if (!formData.birthDate.trim()) {
            newErrors.birthDate = 'La date de naissance est requise';
        } else if (!/^\d{2}\/\d{2}\/\d{4}$/.test(formData.birthDate)) {
            newErrors.birthDate = 'Format invalide (JJ/MM/AAAA)';
        }

        if (!formData.gender) newErrors.gender = 'Le sexe est requis';
        if (!formData.city) newErrors.city = 'La ville est requise';

        if (formData.city === 'Autre' && !formData.otherCity.trim()) {
            newErrors.otherCity = 'Veuillez préciser la ville';
        }

        if (formData.city === 'Abidjan' && !formData.district) {
            newErrors.district = 'Le quartier/commune est requis pour Abidjan';
        }

        if (formData.district === 'Autre' && !formData.otherDistrict.trim()) {
            newErrors.otherDistrict = 'Veuillez préciser le quartier';
        }

        // Validate phone (Côte d'Ivoire format)
        if (!formData.phone.trim()) {
            newErrors.phone = 'Le numéro de téléphone est requis';
        } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) {
            newErrors.phone = 'Numéro invalide (10 chiffres)';
        }

        // Emergency contact validation
        if (!formData.emergencyContactName.trim()) {
            newErrors.emergencyContactName = 'Le nom du contact d\'urgence est requis';
        }

        if (!formData.emergencyContactPhone.trim()) {
            newErrors.emergencyContactPhone = 'Le numéro du contact d\'urgence est requis';
        } else if (!/^[0-9]{10}$/.test(formData.emergencyContactPhone.replace(/\s/g, ''))) {
            newErrors.emergencyContactPhone = 'Numéro invalide (10 chiffres)';
        }

        if (!formData.emergencyContactRelation) {
            newErrors.emergencyContactRelation = 'Le lien de parenté est requis';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleContinue = () => {
        if (!validateForm()) {
            Alert.alert('Formulaire incomplet', 'Veuillez remplir tous les champs obligatoires.');
            return;
        }

        console.log('✅ Informations personnelles:', formData);
        console.log('📦 Données complètes:', {
            ...registrationData,
            personalInfo: formData
        });

        // Navigate to next screen (Medical Info or Allergies based on user type)
        const userType = registrationData.userType;

        if (userType === 'asthma' || userType === 'bpco' || userType === 'both') {
            navigation.navigate('MedicalInfo', {
                ...registrationData,
                personalInfo: formData
            });
        } else {
            // For lambda users, skip medical info or make it optional
            navigation.navigate('Allergies', {
                ...registrationData,
                personalInfo: formData
            });
        }
    };

    const renderInput = (label, field, placeholder, keyboardType = 'default', required = true) => (
        <View style={styles.inputContainer}>
            <Text style={styles.label}>
                {label} {required && <Text style={styles.required}>*</Text>}
            </Text>
            <TextInput
                style={[styles.input, errors[field] && styles.inputError]}
                value={formData[field]}
                onChangeText={(value) => updateField(field, value)}
                placeholder={placeholder}
                placeholderTextColor="#999"
                keyboardType={keyboardType}
            />
            {errors[field] && <Text style={styles.errorText}>{errors[field]}</Text>}
        </View>
    );

    const renderRadioGroup = (label, field, options, required = true) => (
        <View style={styles.inputContainer}>
            <Text style={styles.label}>
                {label} {required && <Text style={styles.required}>*</Text>}
            </Text>
            <View style={styles.radioGroup}>
                {options.map((option) => (
                    <TouchableOpacity
                        key={option}
                        style={[
                            styles.radioButton,
                            formData[field] === option && styles.radioButtonSelected
                        ]}
                        onPress={() => updateField(field, option)}
                    >
                        <View style={styles.radioCircle}>
                            {formData[field] === option && <View style={styles.radioCircleInner} />}
                        </View>
                        <Text style={styles.radioLabel}>{option}</Text>
                    </TouchableOpacity>
                ))}
            </View>
            {errors[field] && <Text style={styles.errorText}>{errors[field]}</Text>}
        </View>
    );

    const renderSelect = (label, field, options, required = true) => (
        <View style={styles.inputContainer}>
            <Text style={styles.label}>
                {label} {required && <Text style={styles.required}>*</Text>}
            </Text>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.selectScroll}
            >
                {options.map((option) => (
                    <TouchableOpacity
                        key={option}
                        style={[
                            styles.selectOption,
                            formData[field] === option && styles.selectOptionSelected
                        ]}
                        onPress={() => updateField(field, option)}
                    >
                        <Text style={[
                            styles.selectOptionText,
                            formData[field] === option && styles.selectOptionTextSelected
                        ]}>
                            {option}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
            {errors[field] && <Text style={styles.errorText}>{errors[field]}</Text>}
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>👤 Informations personnelles</Text>
                    <Text style={styles.subtitle}>
                        Ces informations nous permettent de personnaliser votre suivi
                    </Text>
                </View>

                <View style={styles.form}>
                    {/* Section: Identité */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Identité</Text>
                        {renderInput('Prénom', 'firstName', 'Votre prénom')}
                        {renderInput('Nom', 'lastName', 'Votre nom')}
                        {renderInput('Date de naissance', 'birthDate', 'JJ/MM/AAAA')}
                        {renderRadioGroup('Sexe', 'gender', ['Homme', 'Femme'])}
                    </View>

                    {/* Section: Localisation */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>📍 Localisation</Text>
                        {renderSelect('Ville de résidence', 'city', cities)}

                        {formData.city === 'Autre' && renderInput(
                            'Précisez la ville',
                            'otherCity',
                            'Nom de votre ville'
                        )}

                        {formData.city === 'Abidjan' && (
                            <>
                                {renderSelect('Quartier/Commune', 'district', abidjanDistricts)}
                                {formData.district === 'Autre' && renderInput(
                                    'Précisez le quartier',
                                    'otherDistrict',
                                    'Nom de votre quartier'
                                )}
                            </>
                        )}
                    </View>

                    {/* Section: Contact */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>📞 Contact</Text>
                        {renderInput('Numéro de téléphone', 'phone', '0X XX XX XX XX', 'phone-pad')}
                    </View>

                    {/* Section: Contact d'urgence */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🆘 Contact d'urgence</Text>
                        <Text style={styles.sectionDescription}>
                            Personne à contacter en cas d'urgence
                        </Text>
                        {renderInput('Nom complet', 'emergencyContactName', 'Nom du contact')}
                        {renderInput('Numéro de téléphone', 'emergencyContactPhone', '0X XX XX XX XX', 'phone-pad')}
                        {renderSelect('Lien de parenté', 'emergencyContactRelation', relationships)}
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
        marginBottom: 32,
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
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    required: {
        color: '#F44336',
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
    radioGroup: {
        flexDirection: 'row',
        gap: 16,
    },
    radioButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        flex: 1,
    },
    radioButtonSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    radioCircle: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#CCCCCC',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    radioCircleInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#68D3C8',
    },
    radioLabel: {
        fontSize: 14,
        color: '#1A1A1A',
        fontWeight: '500',
    },
    selectScroll: {
        marginBottom: 8,
    },
    selectOption: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        marginRight: 8,
    },
    selectOptionSelected: {
        backgroundColor: '#68D3C8',
        borderColor: '#68D3C8',
    },
    selectOptionText: {
        fontSize: 14,
        color: '#1A1A1A',
        fontWeight: '500',
    },
    selectOptionTextSelected: {
        color: '#FFFFFF',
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