import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    Linking,
    Alert,
} from 'react-native';
import { emergencyNumbers, hospitals, crisisActionPlan, preventionTips } from '../../data/emergencyData';

export default function EmergencyScreen() {
    const [selectedCity, setSelectedCity] = useState('Abidjan');
    const [showActionPlan, setShowActionPlan] = useState(false);

    const handleCall = (number, name) => {
        Alert.alert(
            `Appeler ${name}`,
            `Voulez-vous appeler le ${number} ?`,
            [
                { text: 'Annuler', style: 'cancel' },
                {
                    text: 'Appeler',
                    onPress: () => {
                        Linking.openURL(`tel:${number}`);
                    },
                },
            ]
        );
    };

    const filteredHospitals = hospitals.filter(h => h.city === selectedCity);
    const cities = [...new Set(hospitals.map(h => h.city))];

    if (showActionPlan) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <ScrollView style={styles.container}>
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => setShowActionPlan(false)}
                        >
                            <Text style={styles.backIcon}>←</Text>
                            <Text style={styles.backText}>Retour</Text>
                        </TouchableOpacity>
                        <Text style={styles.title}>🚨 Plan d'Action d'Urgence</Text>
                    </View>

                    {/* Signes d'alerte */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>⚠️ Signes d'une crise grave</Text>
                        <View style={styles.alertBox}>
                            {crisisActionPlan.signs.map((sign, index) => (
                                <Text key={index} style={styles.alertText}>
                                    • {sign}
                                </Text>
                            ))}
                        </View>
                    </View>

                    {/* Actions immédiates */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🎯 Actions immédiates</Text>
                        {crisisActionPlan.immediateActions.map((action) => (
                            <View key={action.step} style={styles.actionCard}>
                                <View style={styles.actionNumber}>
                                    <Text style={styles.actionNumberText}>{action.step}</Text>
                                </View>
                                <View style={styles.actionContent}>
                                    <Text style={styles.actionIcon}>{action.icon}</Text>
                                    <Text style={styles.actionTitle}>{action.title}</Text>
                                    <Text style={styles.actionDescription}>{action.description}</Text>
                                </View>
                            </View>
                        ))}
                    </View>

                    {/* Quand appeler les urgences */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>📞 Appelez le +225 0749960324 (SAMU) si :</Text>
                        <View style={styles.emergencyBox}>
                            {crisisActionPlan.whenToCallEmergency.map((reason, index) => (
                                <Text key={index} style={styles.emergencyText}>
                                    • {reason}
                                </Text>
                            ))}
                        </View>
                    </View>

                    {/* Bouton d'appel rapide */}
                    <TouchableOpacity
                        style={styles.quickCallButton}
                        onPress={() => handleCall('185', 'SAMU')}
                    >
                        <Text style={styles.quickCallIcon}>🚑</Text>
                        <Text style={styles.quickCallText}>Appeler le SAMU (185)</Text>
                    </TouchableOpacity>

                    <View style={{ height: 40 }} />
                </ScrollView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>🚨 Urgences & Contacts</Text>
                    <Text style={styles.subtitle}>Numéros et hôpitaux en Côte d'Ivoire</Text>
                </View>

                {/* Plan d'action button */}
                <TouchableOpacity
                    style={styles.actionPlanButton}
                    onPress={() => setShowActionPlan(true)}
                >
                    <Text style={styles.actionPlanIcon}>📋</Text>
                    <View style={styles.actionPlanContent}>
                        <Text style={styles.actionPlanTitle}>Plan d'Action d'Urgence</Text>
                        <Text style={styles.actionPlanSubtitle}>Que faire en cas de crise ?</Text>
                    </View>
                    <Text style={styles.actionPlanArrow}>→</Text>
                </TouchableOpacity>

                {/* Numéros d'urgence */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📞 Numéros d'Urgence</Text>
                    {emergencyNumbers.map((emergency) => (
                        <TouchableOpacity
                            key={emergency.id}
                            style={[styles.emergencyCard, { borderLeftColor: emergency.color }]}
                            onPress={() => handleCall(emergency.number, emergency.name)}
                        >
                            <Text style={styles.emergencyIcon}>{emergency.icon}</Text>
                            <View style={styles.emergencyInfo}>
                                <Text style={styles.emergencyName}>{emergency.name}</Text>
                                <Text style={styles.emergencyDescription}>{emergency.description}</Text>
                                <Text style={styles.emergencyAvailable}>{emergency.available}</Text>
                            </View>
                            <View style={[styles.emergencyNumberBox, { backgroundColor: emergency.color }]}>
                                <Text style={styles.emergencyNumber}>{emergency.number}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Sélecteur de ville */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🏥 Hôpitaux avec Pneumologie</Text>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.citySelector}
                        contentContainerStyle={styles.citySelectorContent}
                    >
                        {cities.map((city) => (
                            <TouchableOpacity
                                key={city}
                                style={[
                                    styles.cityChip,
                                    selectedCity === city && styles.cityChipActive
                                ]}
                                onPress={() => setSelectedCity(city)}
                            >
                                <Text style={[
                                    styles.cityChipText,
                                    selectedCity === city && styles.cityChipTextActive
                                ]}>
                                    {city}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Liste des hôpitaux */}
                <View style={styles.section}>
                    {filteredHospitals.map((hospital) => (
                        <View key={hospital.id} style={styles.hospitalCard}>
                            <View style={styles.hospitalHeader}>
                                <Text style={styles.hospitalName}>{hospital.name}</Text>
                                {hospital.hasPneumology && (
                                    <View style={styles.pneumoBadge}>
                                        <Text style={styles.pneumoBadgeText}>🫁 Pneumo</Text>
                                    </View>
                                )}
                            </View>
                            <Text style={styles.hospitalAddress}>📍 {hospital.address}</Text>
                            {hospital.district && (
                                <Text style={styles.hospitalDistrict}>{hospital.district}</Text>
                            )}
                            <View style={styles.hospitalServices}>
                                {hospital.services.map((service, index) => (
                                    <View key={index} style={styles.serviceTag}>
                                        <Text style={styles.serviceTagText}>{service}</Text>
                                    </View>
                                ))}
                            </View>
                            <TouchableOpacity
                                style={styles.hospitalCallButton}
                                onPress={() => handleCall(hospital.phone, hospital.name)}
                            >
                                <Text style={styles.hospitalCallIcon}>📞</Text>
                                <Text style={styles.hospitalCallText}>{hospital.phone}</Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>

                {/* Conseils de prévention */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>💡 Conseils de Prévention</Text>
                    {preventionTips.map((tip) => (
                        <View key={tip.id} style={styles.tipCard}>
                            <Text style={styles.tipIcon}>{tip.icon}</Text>
                            <View style={styles.tipContent}>
                                <Text style={styles.tipTitle}>{tip.title}</Text>
                                <Text style={styles.tipDescription}>{tip.description}</Text>
                            </View>
                        </View>
                    ))}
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
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    backIcon: {
        fontSize: 24,
        color: '#68D3C8',
        marginRight: 8,
    },
    backText: {
        fontSize: 16,
        color: '#68D3C8',
        fontWeight: '600',
    },
    actionPlanButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF3E0',
        marginHorizontal: 20,
        marginTop: 16,
        borderRadius: 12,
        padding: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#FF9800',
    },
    actionPlanIcon: {
        fontSize: 32,
        marginRight: 12,
    },
    actionPlanContent: {
        flex: 1,
    },
    actionPlanTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    actionPlanSubtitle: {
        fontSize: 14,
        color: '#666666',
    },
    actionPlanArrow: {
        fontSize: 24,
        color: '#FF9800',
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
    emergencyCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    emergencyIcon: {
        fontSize: 32,
        marginRight: 12,
    },
    emergencyInfo: {
        flex: 1,
    },
    emergencyName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 2,
    },
    emergencyDescription: {
        fontSize: 13,
        color: '#666666',
        marginBottom: 2,
    },
    emergencyAvailable: {
        fontSize: 12,
        color: '#4CAF50',
        fontWeight: '600',
    },
    emergencyNumberBox: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    emergencyNumber: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    citySelector: {
        marginBottom: 16,
    },
    citySelectorContent: {
        gap: 8,
    },
    cityChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    cityChipActive: {
        backgroundColor: '#F0FAF9',
        borderColor: '#68D3C8',
    },
    cityChipText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666666',
    },
    cityChipTextActive: {
        color: '#68D3C8',
    },
    hospitalCard: {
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
    hospitalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    hospitalName: {
        flex: 1,
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginRight: 8,
    },
    pneumoBadge: {
        backgroundColor: '#E8F5E9',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    pneumoBadgeText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#4CAF50',
    },
    hospitalAddress: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 4,
    },
    hospitalDistrict: {
        fontSize: 13,
        color: '#999999',
        marginBottom: 8,
    },
    hospitalServices: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginBottom: 12,
    },
    serviceTag: {
        backgroundColor: '#F0FAF9',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    serviceTagText: {
        fontSize: 11,
        color: '#68D3C8',
        fontWeight: '600',
    },
    hospitalCallButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#68D3C8',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        justifyContent: 'center',
    },
    hospitalCallIcon: {
        fontSize: 16,
        marginRight: 8,
    },
    hospitalCallText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
    tipCard: {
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
    tipIcon: {
        fontSize: 28,
        marginRight: 12,
    },
    tipContent: {
        flex: 1,
    },
    tipTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    tipDescription: {
        fontSize: 14,
        color: '#666666',
        lineHeight: 20,
    },
    alertBox: {
        backgroundColor: '#FFEBEE',
        borderRadius: 12,
        padding: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#F44336',
    },
    alertText: {
        fontSize: 14,
        color: '#1A1A1A',
        lineHeight: 22,
        marginBottom: 4,
    },
    actionCard: {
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
    actionNumber: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#68D3C8',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    actionNumberText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    actionContent: {
        flex: 1,
    },
    actionIcon: {
        fontSize: 24,
        marginBottom: 4,
    },
    actionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    actionDescription: {
        fontSize: 14,
        color: '#666666',
        lineHeight: 20,
    },
    emergencyBox: {
        backgroundColor: '#FFF3E0',
        borderRadius: 12,
        padding: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#FF9800',
    },
    emergencyText: {
        fontSize: 14,
        color: '#1A1A1A',
        lineHeight: 22,
        marginBottom: 4,
    },
    quickCallButton: {
        backgroundColor: '#F44336',
        marginHorizontal: 20,
        marginTop: 24,
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    quickCallIcon: {
        fontSize: 24,
        marginRight: 8,
    },
    quickCallText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
