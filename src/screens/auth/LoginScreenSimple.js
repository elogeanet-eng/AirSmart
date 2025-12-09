import React, { useState, useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    TextInput,
    Alert,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { AuthContext } from '../../context/AuthContext';

// Composant Input
const SimpleInput = ({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry = false,
    keyboardType = 'default',
    error
}) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={styles.inputContainer}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View style={[styles.inputWrapper, error && styles.inputError]}>
                <Text style={styles.inputIcon}>
                    {secureTextEntry ? '🔒' : '📧'}
                </Text>
                <TextInput
                    style={styles.input}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#9E9E9E"
                    secureTextEntry={secureTextEntry && !showPassword}
                    keyboardType={keyboardType}
                    autoCapitalize="none"
                />
                {secureTextEntry && (
                    <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                        style={styles.eyeIcon}
                    >
                        <Text style={styles.eyeEmoji}>{showPassword ? '👁️' : '🔒'}</Text>
                    </TouchableOpacity>
                )}
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

// Composant Bouton
const SimpleButton = ({ title, onPress, loading = false }) => {
    return (
        <TouchableOpacity
            style={styles.button}
            onPress={onPress}
            disabled={loading}
            activeOpacity={0.8}
        >
            <Text style={styles.buttonText}>{loading ? 'Connexion...' : title}</Text>
        </TouchableOpacity>
    );
};

export default function LoginScreenSimple({ navigation }) {
    const authContext = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const validateForm = () => {
        const newErrors = {};

        if (!email.trim()) {
            newErrors.email = 'L\'email est requis';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email invalide';
        }

        if (!password) {
            newErrors.password = 'Le mot de passe est requis';
        } else if (password.length < 6) {
            newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async () => {
        if (!validateForm()) return;

        setLoading(true);

        try {
            // Si AuthContext existe, on l'utilise
            if (authContext && authContext.login) {
                const result = await authContext.login(email, password);

                if (result.success) {
                    Alert.alert('Succès', 'Connexion réussie !');
                } else {
                    Alert.alert('Erreur', result.error || 'Email ou mot de passe incorrect');
                }
            } else {
                // Sinon, simulation simple
                await new Promise(resolve => setTimeout(resolve, 1000));
                Alert.alert('Succès', 'Connexion réussie (mode test) !');
            }
        } catch (error) {
            Alert.alert('Erreur', 'Une erreur est survenue. Veuillez réessayer.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Bouton retour */}
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.backText}>← Retour</Text>
                    </TouchableOpacity>

                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.logo}>☁️</Text>
                        <Text style={styles.title}>Bon retour !</Text>
                        <Text style={styles.subtitle}>Connectez-vous pour continuer</Text>
                    </View>

                    {/* Formulaire */}
                    <View style={styles.form}>
                        <SimpleInput
                            label="Email"
                            value={email}
                            onChangeText={setEmail}
                            placeholder="votre.email@exemple.com"
                            keyboardType="email-address"
                            error={errors.email}
                        />

                        <SimpleInput
                            label="Mot de passe"
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Votre mot de passe"
                            secureTextEntry
                            error={errors.password}
                        />

                        <TouchableOpacity
                            style={styles.forgotPassword}
                            onPress={() => Alert.alert('Info', 'Fonctionnalité bientôt disponible')}
                        >
                            <Text style={styles.forgotPasswordText}>
                                Mot de passe oublié ?
                            </Text>
                        </TouchableOpacity>

                        <SimpleButton
                            title="Se connecter"
                            onPress={handleLogin}
                            loading={loading}
                        />
                    </View>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Pas encore de compte ?</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text style={styles.footerLink}>S'inscrire</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0FAF9',
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 40,
    },
    backButton: {
        marginBottom: 20,
    },
    backText: {
        fontSize: 16,
        color: '#68D3C8',
        fontWeight: '600',
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logo: {
        fontSize: 60,
        marginBottom: 16,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#002B49',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#758A99',
    },
    form: {
        marginBottom: 32,
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#002B49',
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        paddingHorizontal: 12,
        height: 50,
    },
    inputError: {
        borderColor: '#F44336',
        borderWidth: 2,
    },
    inputIcon: {
        fontSize: 20,
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#002B49',
    },
    eyeIcon: {
        padding: 4,
    },
    eyeEmoji: {
        fontSize: 16,
    },
    errorText: {
        fontSize: 12,
        color: '#F44336',
        marginTop: 4,
        marginLeft: 4,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: 24,
    },
    forgotPasswordText: {
        fontSize: 14,
        color: '#68D3C8',
        fontWeight: '600',
    },
    button: {
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#68D3C8',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    footerText: {
        fontSize: 14,
        color: '#758A99',
    },
    footerLink: {
        fontSize: 14,
        color: '#68D3C8',
        fontWeight: '600',
    },
});