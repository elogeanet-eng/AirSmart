import React, { useState, useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    Switch,
    Alert,
} from 'react-native';
import { AuthContext } from '../../context/AuthContext';

export default function SettingsScreen() {
    const { user, logout } = useContext(AuthContext);

    // États pour les notifications
    const [notifications, setNotifications] = useState({
        dailyReminder: true,
        riskAlerts: true,
        treatmentReminders: true,
        monthlyDoctor: true,
        weatherAlerts: true,
    });

    // États pour les préférences
    const [darkMode, setDarkMode] = useState(false);
    const [language, setLanguage] = useState('fr');

    const handleNotificationToggle = (key) => {
        setNotifications(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const handleDeleteAccount = () => {
        Alert.alert(
            '⚠️ Supprimer le compte',
            'Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible et toutes vos données seront perdues.',
            [
                {
                    text: 'Annuler',
                    style: 'cancel'
                },
                {
                    text: 'Supprimer',
                    style: 'destructive',
                    onPress: () => {
                        Alert.alert(
                            '✅ Compte supprimé',
                            'Votre compte a été supprimé avec succès.',
                            [{ text: 'OK', onPress: logout }]
                        );
                    }
                }
            ]
        );
    };

    const handleExportData = () => {
        Alert.alert(
            '📄 Export des données',
            'Vos données seront exportées au format JSON. Vous recevrez un email avec le fichier.',
            [
                { text: 'Annuler', style: 'cancel' },
                {
                    text: 'Exporter', onPress: () => {
                        Alert.alert('✅ Export en cours', 'Vous recevrez un email dans quelques minutes.');
                    }
                }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>⚙️ Paramètres</Text>
                    <Text style={styles.subtitle}>Personnalisez votre expérience</Text>
                </View>

                {/* Profil */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>👤 Profil</Text>

                    <View style={styles.profileCard}>
                        <View style={styles.profileAvatar}>
                            <Text style={styles.profileAvatarText}>
                                {user?.personalInfo?.firstName?.charAt(0) || 'U'}
                            </Text>
                        </View>
                        <View style={styles.profileInfo}>
                            <Text style={styles.profileName}>
                                {user?.personalInfo?.firstName || 'Utilisateur'} {user?.personalInfo?.lastName || ''}
                            </Text>
                            <Text style={styles.profileEmail}>{user?.email || 'email@example.com'}</Text>
                            <Text style={styles.profileType}>
                                {user?.userType === 'lambda' ? '👤 Utilisateur lambda' :
                                    user?.userType === 'asthma' ? '🫁 Patient asthmatique' :
                                        user?.userType === 'bpco' ? '🫁 Patient BPCO' :
                                            '🫁 Asthme et BPCO'}
                            </Text>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuIcon}>✏️</Text>
                        <Text style={styles.menuText}>Modifier mon profil</Text>
                        <Text style={styles.menuArrow}>→</Text>
                    </TouchableOpacity>
                </View>

                {/* Notifications */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🔔 Notifications</Text>

                    <View style={styles.card}>
                        <View style={styles.settingItem}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingLabel}>Rappel saisie quotidienne</Text>
                                <Text style={styles.settingDescription}>Tous les jours à 20h</Text>
                            </View>
                            <Switch
                                value={notifications.dailyReminder}
                                onValueChange={() => handleNotificationToggle('dailyReminder')}
                                trackColor={{ false: '#E0E0E0', true: '#68D3C8' }}
                                thumbColor={notifications.dailyReminder ? '#FFFFFF' : '#F4F3F4'}
                            />
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.settingItem}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingLabel}>Alertes de risque</Text>
                                <Text style={styles.settingDescription}>Risque élevé ou critique</Text>
                            </View>
                            <Switch
                                value={notifications.riskAlerts}
                                onValueChange={() => handleNotificationToggle('riskAlerts')}
                                trackColor={{ false: '#E0E0E0', true: '#68D3C8' }}
                                thumbColor={notifications.riskAlerts ? '#FFFFFF' : '#F4F3F4'}
                            />
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.settingItem}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingLabel}>Rappels de traitement</Text>
                                <Text style={styles.settingDescription}>Matin et soir</Text>
                            </View>
                            <Switch
                                value={notifications.treatmentReminders}
                                onValueChange={() => handleNotificationToggle('treatmentReminders')}
                                trackColor={{ false: '#E0E0E0', true: '#68D3C8' }}
                                thumbColor={notifications.treatmentReminders ? '#FFFFFF' : '#F4F3F4'}
                            />
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.settingItem}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingLabel}>Rappel rendez-vous médecin</Text>
                                <Text style={styles.settingDescription}>Tous les mois</Text>
                            </View>
                            <Switch
                                value={notifications.monthlyDoctor}
                                onValueChange={() => handleNotificationToggle('monthlyDoctor')}
                                trackColor={{ false: '#E0E0E0', true: '#68D3C8' }}
                                thumbColor={notifications.monthlyDoctor ? '#FFFFFF' : '#F4F3F4'}
                            />
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.settingItem}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingLabel}>Alertes météo/pollution</Text>
                                <Text style={styles.settingDescription}>Conditions défavorables</Text>
                            </View>
                            <Switch
                                value={notifications.weatherAlerts}
                                onValueChange={() => handleNotificationToggle('weatherAlerts')}
                                trackColor={{ false: '#E0E0E0', true: '#68D3C8' }}
                                thumbColor={notifications.weatherAlerts ? '#FFFFFF' : '#F4F3F4'}
                            />
                        </View>
                    </View>
                </View>

                {/* Préférences */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🎨 Préférences</Text>

                    <View style={styles.card}>
                        <View style={styles.settingItem}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingLabel}>Mode sombre</Text>
                                <Text style={styles.settingDescription}>Apparence de l'application</Text>
                            </View>
                            <Switch
                                value={darkMode}
                                onValueChange={setDarkMode}
                                trackColor={{ false: '#E0E0E0', true: '#68D3C8' }}
                                thumbColor={darkMode ? '#FFFFFF' : '#F4F3F4'}
                            />
                        </View>

                        <View style={styles.divider} />

                        <TouchableOpacity style={styles.settingItem}>
                            <View style={styles.settingInfo}>
                                <Text style={styles.settingLabel}>Langue</Text>
                                <Text style={styles.settingDescription}>Français</Text>
                            </View>
                            <Text style={styles.menuArrow}>→</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Confidentialité & Données */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🔒 Confidentialité & Données</Text>

                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuIcon}>👁️</Text>
                        <Text style={styles.menuText}>Voir mes données collectées</Text>
                        <Text style={styles.menuArrow}>→</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.menuItem}
                        onPress={handleExportData}
                    >
                        <Text style={styles.menuIcon}>📥</Text>
                        <Text style={styles.menuText}>Exporter mes données</Text>
                        <Text style={styles.menuArrow}>→</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuIcon}>📜</Text>
                        <Text style={styles.menuText}>Politique de confidentialité</Text>
                        <Text style={styles.menuArrow}>→</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuIcon}>📄</Text>
                        <Text style={styles.menuText}>Conditions d'utilisation</Text>
                        <Text style={styles.menuArrow}>→</Text>
                    </TouchableOpacity>
                </View>

                {/* À propos */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>ℹ️ À propos</Text>

                    <View style={styles.card}>
                        <View style={styles.aboutItem}>
                            <Text style={styles.aboutLabel}>Version</Text>
                            <Text style={styles.aboutValue}>1.2.0</Text>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.aboutItem}>
                            <Text style={styles.aboutLabel}>Développé par</Text>
                            <Text style={styles.aboutValue}>SANOVIA</Text>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuIcon}>🐛</Text>
                        <Text style={styles.menuText}>Signaler un bug</Text>
                        <Text style={styles.menuArrow}>→</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuIcon}>⭐</Text>
                        <Text style={styles.menuText}>Évaluer l'application</Text>
                        <Text style={styles.menuArrow}>→</Text>
                    </TouchableOpacity>
                </View>

                {/* Actions dangereuses */}
                <View style={styles.section}>
                    <TouchableOpacity
                        style={styles.dangerButton}
                        onPress={handleDeleteAccount}
                    >
                        <Text style={styles.dangerIcon}>🗑️</Text>
                        <Text style={styles.dangerText}>Supprimer mon compte</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.logoutButton}
                        onPress={logout}
                    >
                        <Text style={styles.logoutText}>Se déconnecter</Text>
                    </TouchableOpacity>
                </View>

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
    },
    section: {
        marginTop: 24,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 12,
    },
    profileCard: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    profileAvatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#68D3C8',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    profileAvatarText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    profileInfo: {
        flex: 1,
        justifyContent: 'center',
    },
    profileName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    profileEmail: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 4,
    },
    profileType: {
        fontSize: 13,
        color: '#68D3C8',
        fontWeight: '600',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    settingItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    settingInfo: {
        flex: 1,
        marginRight: 16,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    settingDescription: {
        fontSize: 13,
        color: '#999999',
    },
    divider: {
        height: 1,
        backgroundColor: '#E0E0E0',
        marginVertical: 12,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    menuIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    menuText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    menuArrow: {
        fontSize: 20,
        color: '#68D3C8',
    },
    aboutItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    aboutLabel: {
        fontSize: 16,
        color: '#666666',
    },
    aboutValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    dangerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFEBEE',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#F44336',
    },
    dangerIcon: {
        fontSize: 20,
        marginRight: 8,
    },
    dangerText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#F44336',
    },
    logoutButton: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#68D3C8',
    },
    logoutText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#68D3C8',
    },
});
