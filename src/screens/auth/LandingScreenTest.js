import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    SafeAreaView,
    TouchableOpacity,
} from 'react-native';

// Composant Bouton Simple
const SimpleButton = ({ title, onPress, variant = 'primary' }) => {
    const buttonStyle = variant === 'primary'
        ? styles.buttonPrimary
        : styles.buttonSecondary;
    const textStyle = variant === 'primary'
        ? styles.buttonTextPrimary
        : styles.buttonTextSecondary;

    return (
        <TouchableOpacity
            style={[styles.button, buttonStyle]}
            onPress={() => {
                console.log('Bouton cliqué:', title);
                onPress();
            }}
            activeOpacity={0.8}
        >
            <Text style={textStyle}>{title}</Text>
        </TouchableOpacity>
    );
};

// Composant Fonctionnalité
const FeatureItem = ({ icon, title, description }) => {
    return (
        <View style={styles.featureItem}>
            <View style={styles.featureIconContainer}>
                <Text style={styles.featureIcon}>{icon}</Text>
            </View>
            <View style={styles.featureText}>
                <Text style={styles.featureTitle}>{title}</Text>
                <Text style={styles.featureDescription}>{description}</Text>
            </View>
        </View>
    );
};

// Composant Statistique
const StatItem = ({ value, label }) => {
    return (
        <View style={styles.statItem}>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );
};

// COMPOSANT PRINCIPAL
export default function LandingScreenTest({ navigation }) {
    const handleRegister = () => {
        console.log('Navigation vers Register');
        navigation.navigate('Register');
    };

    const handleLogin = () => {
        console.log('Navigation vers Login');
        navigation.navigate('Login');
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Logo et Titre */}
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <Text style={styles.logoIcon}>☁️</Text>
                    </View>
                    <Text style={styles.title}>AirSmart</Text>
                    <Text style={styles.subtitle}>
                        Votre assistant respiratoire intelligent
                    </Text>
                </View>

                {/* Carte principale */}
                <View style={styles.mainCard}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardTitle}>Respirez mieux, vivez mieux</Text>
                        <Text style={styles.cardDescription}>
                            Un système intelligent de prédiction et prévention des maladies
                            respiratoires adapté au contexte ivoirien
                        </Text>
                    </View>

                    {/* Fonctionnalités */}
                    <View style={styles.features}>
                        <FeatureItem
                            icon="📈"
                            title="Prédiction Intelligente"
                            description="Anticipez les crises respiratoires 24-72h à l'avance"
                        />
                        <FeatureItem
                            icon="🛡️"
                            title="Prévention Active"
                            description="Recevez des alertes et conseils personnalisés"
                        />
                        <FeatureItem
                            icon="❤️"
                            title="Suivi Médical"
                            description="Historique complet pour vous et votre médecin"
                        />
                    </View>
                </View>

                {/* Statistiques */}
                <View style={styles.statsContainer}>
                    <StatItem value="24-72h" label="Prédiction" />
                    <StatItem value="100%" label="Personnalisé" />
                    <StatItem value="24/7" label="Disponible" />
                </View>
            </ScrollView>

            {/* Boutons d'action */}
            <View style={styles.buttonContainer}>
                <SimpleButton
                    title="Commencer"
                    onPress={handleRegister}
                    variant="primary"
                />
                <SimpleButton
                    title="J'ai déjà un compte"
                    onPress={handleLogin}
                    variant="secondary"
                />

                <Text style={styles.disclaimer}>
                    Cette application ne remplace pas un avis médical professionnel. En
                    cas d'urgence, contactez immédiatement un médecin.
                </Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0FAF9',
    },
    scrollContent: {
        paddingTop: 48,
        paddingHorizontal: 24,
        paddingBottom: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    logoContainer: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    logoIcon: {
        fontSize: 48,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#002B49',
        marginTop: 16,
    },
    subtitle: {
        fontSize: 18,
        color: '#758A99',
        marginTop: 8,
        textAlign: 'center',
    },
    mainCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        marginBottom: 24,
    },
    cardHeader: {
        marginBottom: 24,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#002B49',
        textAlign: 'center',
    },
    cardDescription: {
        fontSize: 16,
        color: '#758A99',
        textAlign: 'center',
        marginTop: 8,
        lineHeight: 24,
    },
    features: {
        gap: 20,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    featureIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#E6F6F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    featureIcon: {
        fontSize: 24,
    },
    featureText: {
        flex: 1,
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#002B49',
        marginBottom: 4,
    },
    featureDescription: {
        fontSize: 14,
        color: '#758A99',
        lineHeight: 20,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 8,
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#002B49',
    },
    statLabel: {
        fontSize: 14,
        color: '#758A99',
        marginTop: 4,
    },
    buttonContainer: {
        paddingHorizontal: 24,
        paddingBottom: 32,
        gap: 12,
    },
    button: {
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonPrimary: {
        backgroundColor: '#68D3C8',
    },
    buttonSecondary: {
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#68D3C8',
    },
    buttonTextPrimary: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    buttonTextSecondary: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#68D3C8',
    },
    disclaimer: {
        fontSize: 12,
        color: '#9E9E9E',
        textAlign: 'center',
        marginTop: 16,
        paddingHorizontal: 16,
        lineHeight: 18,
    },
});