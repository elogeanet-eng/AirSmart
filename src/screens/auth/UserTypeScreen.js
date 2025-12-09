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

export default function UserTypeSelectionScreen({ navigation, registrationData }) {
    const [selectedType, setSelectedType] = useState(null);

    const userTypes = [
        {
            id: 'lambda',
            icon: '👤',
            title: 'Utilisateur lambda',
            subtitle: 'Personne en bonne santé respiratoire',
            description: [
                'Aucun problème respiratoire diagnostiqué',
                'Souhaite prévenir les maladies respiratoires',
                'Veut surveiller sa santé respiratoire',
                'Intéressé par la sensibilisation'
            ]
        },
        {
            id: 'asthma',
            icon: '🫁',
            title: 'Patient asthmatique',
            subtitle: 'Diagnostiqué avec l\'asthme',
            description: [
                'Diagnostiqué avec l\'asthme',
                'Nécessite un suivi régulier',
                'Sujet à des crises'
            ]
        },
        {
            id: 'bpco',
            icon: '🫁',
            title: 'Patient atteint de BPCO',
            subtitle: 'Diagnostiqué avec la BPCO',
            description: [
                'Diagnostiqué avec la BPCO',
                'Nécessite un suivi régulier',
                'Dégradation progressive des poumons'
            ]
        },
        {
            id: 'both',
            icon: '🫁',
            title: 'Asthme ET BPCO',
            subtitle: 'Double diagnostic',
            description: [
                'Double diagnostic',
                'Suivi renforcé nécessaire'
            ]
        }
    ];

    const handleContinue = () => {
        if (!selectedType) {
            Alert.alert(
                'Sélection requise',
                'Veuillez sélectionner votre profil pour continuer.'
            );
            return;
        }

        console.log('✅ Type sélectionné:', selectedType);
        console.log('📦 Données complètes:', {
            ...registrationData,
            userType: selectedType
        });

        // Navigation vers PersonalInfo avec toutes les données
        navigation.navigate('PersonalInfo', {
            userType: selectedType
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>Vous êtes :</Text>
                    <Text style={styles.subtitle}>
                        Sélectionnez le profil qui vous correspond
                    </Text>
                </View>

                <View style={styles.typesContainer}>
                    {userTypes.map((type) => (
                        <TouchableOpacity
                            key={type.id}
                            style={[
                                styles.typeCard,
                                selectedType === type.id && styles.typeCardSelected
                            ]}
                            onPress={() => {
                                console.log('Type sélectionné:', type.id);
                                setSelectedType(type.id);
                            }}
                            activeOpacity={0.7}
                        >
                            <View style={styles.cardHeader}>
                                <Text style={styles.icon}>{type.icon}</Text>
                                <View style={styles.cardHeaderText}>
                                    <Text style={styles.typeTitle}>{type.title}</Text>
                                    <Text style={styles.typeSubtitle}>{type.subtitle}</Text>
                                </View>
                                <View style={[
                                    styles.radioButton,
                                    selectedType === type.id && styles.radioButtonSelected
                                ]}>
                                    {selectedType === type.id && (
                                        <View style={styles.radioButtonInner} />
                                    )}
                                </View>
                            </View>

                            <View style={styles.descriptionContainer}>
                                {type.description.map((desc, index) => (
                                    <View key={index} style={styles.descriptionItem}>
                                        <Text style={styles.bullet}>•</Text>
                                        <Text style={styles.descriptionText}>{desc}</Text>
                                    </View>
                                ))}
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.infoBox}>
                    <Text style={styles.infoIcon}>ℹ️</Text>
                    <Text style={styles.infoText}>
                        <Text style={styles.infoBold}>Tous les utilisateurs</Text> ont accès à
                        <Text style={styles.infoBold}> TOUTES les fonctionnalités</Text>.
                        {'\n\n'}
                        La différence : adaptation des messages, recommandations et alertes selon votre profil.
                    </Text>
                </View>

                <TouchableOpacity
                    style={[
                        styles.continueButton,
                        !selectedType && styles.continueButtonDisabled
                    ]}
                    onPress={handleContinue}
                    disabled={!selectedType}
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
    },
    typesContainer: {
        padding: 20,
    },
    typeCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    typeCardSelected: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    icon: {
        fontSize: 40,
        marginRight: 12,
    },
    cardHeaderText: {
        flex: 1,
    },
    typeTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    typeSubtitle: {
        fontSize: 14,
        color: '#666666',
    },
    radioButton: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#CCCCCC',
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioButtonSelected: {
        borderColor: '#68D3C8',
    },
    radioButtonInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#68D3C8',
    },
    descriptionContainer: {
        marginTop: 8,
    },
    descriptionItem: {
        flexDirection: 'row',
        marginBottom: 6,
    },
    bullet: {
        color: '#68D3C8',
        marginRight: 8,
        fontSize: 16,
    },
    descriptionText: {
        flex: 1,
        fontSize: 14,
        color: '#555555',
        lineHeight: 20,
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
    infoBold: {
        fontWeight: 'bold',
    },
    continueButton: {
        backgroundColor: '#68D3C8',
        marginHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 12,
    },
    continueButtonDisabled: {
        backgroundColor: '#CCCCCC',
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