import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HistoryScreen() {
    const [loading, setLoading] = useState(true);
    const [period, setPeriod] = useState(30);
    const [stats, setStats] = useState(null);
    const [hasData, setHasData] = useState(false);

    useEffect(() => {
        loadHistoryData();
    }, [period]);

    const loadHistoryData = async () => {
        try {
            setLoading(true);

            const symptomsHistory = await AsyncStorage.getItem('symptomsHistory');

            if (symptomsHistory) {
                const data = JSON.parse(symptomsHistory);
                const recentData = data.slice(-period);

                if (recentData.length > 0) {
                    calculateStats(recentData);
                    setHasData(true);
                } else {
                    setHasData(false);
                    setStats(null);
                }
            } else {
                setHasData(false);
                setStats(null);
            }

            setLoading(false);
        } catch (error) {
            console.error('❌ Erreur lors du chargement de l\'historique:', error);
            setLoading(false);
        }
    };

    const calculateStats = (data) => {
        const totalDays = data.length;

        let stableDays = 0;
        let totalMedicationUse = 0;
        let totalNightWakeups = 0;
        let totalCough = 0;
        let totalBreathlessness = 0;
        let totalWheezing = 0;
        let totalChestTightness = 0;

        data.forEach(entry => {
            const avgSymptoms = (
                (entry.symptoms?.cough || 0) +
                (entry.symptoms?.breathlessness || 0) +
                (entry.symptoms?.wheezing || 0) +
                (entry.symptoms?.chestTightness || 0)
            ) / 4;

            if (avgSymptoms < 3) stableDays++;

            totalCough += entry.symptoms?.cough || 0;
            totalBreathlessness += entry.symptoms?.breathlessness || 0;
            totalWheezing += entry.symptoms?.wheezing || 0;
            totalChestTightness += entry.symptoms?.chestTightness || 0;

            totalMedicationUse += parseInt(entry.rescueMedication) || 0;

            const wakeups = entry.nightWakeups === '3+' ? 3 : (parseInt(entry.nightWakeups) || 0);
            totalNightWakeups += wakeups;
        });

        const avgMedicationPerDay = totalDays > 0 ? (totalMedicationUse / totalDays).toFixed(1) : 0;
        const avgWakeupsPerNight = totalDays > 0 ? (totalNightWakeups / totalDays).toFixed(1) : 0;
        const stablePercentage = totalDays > 0 ? Math.round((stableDays / totalDays) * 100) : 0;

        const avgCough = totalDays > 0 ? (totalCough / totalDays).toFixed(1) : 0;
        const avgBreathlessness = totalDays > 0 ? (totalBreathlessness / totalDays).toFixed(1) : 0;
        const avgWheezing = totalDays > 0 ? (totalWheezing / totalDays).toFixed(1) : 0;
        const avgChestTightness = totalDays > 0 ? (totalChestTightness / totalDays).toFixed(1) : 0;

        const controlScore = Math.max(0, 100 - (
            (parseFloat(avgMedicationPerDay) * 10) +
            (parseFloat(avgWakeupsPerNight) * 15) +
            ((100 - stablePercentage) * 0.5)
        ));

        setStats({
            totalDays,
            stableDays,
            stablePercentage,
            avgMedicationPerDay,
            avgWakeupsPerNight,
            controlScore: Math.round(controlScore),
            totalMedicationUse,
            totalNightWakeups,
            avgCough,
            avgBreathlessness,
            avgWheezing,
            avgChestTightness
        });
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#68D3C8" />
                    <Text style={styles.loadingText}>Chargement de l'historique...</Text>
                </View>
            </SafeAreaView>
        );
    }

    if (!hasData) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.title}>📊 Historique</Text>
                </View>
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyIcon}>📭</Text>
                    <Text style={styles.emptyTitle}>Aucune donnée disponible</Text>
                    <Text style={styles.emptyText}>
                        Commencez par saisir vos symptômes quotidiens pour voir vos statistiques ici.
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>📊 Historique</Text>
                    <Text style={styles.subtitle}>Analyse de vos données</Text>
                </View>

                {/* Period Selector */}
                <View style={styles.periodSelector}>
                    {[7, 30, 90].map(days => (
                        <TouchableOpacity
                            key={days}
                            style={[
                                styles.periodButton,
                                period === days && styles.periodButtonActive
                            ]}
                            onPress={() => setPeriod(days)}
                        >
                            <Text style={[
                                styles.periodButtonText,
                                period === days && styles.periodButtonTextActive
                            ]}>
                                {days} jours
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Statistiques Résumé */}
                {stats && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>📈 Résumé de la période</Text>

                        <View style={styles.statsGrid}>
                            <View style={styles.statCard}>
                                <Text style={styles.statValue}>{stats.stableDays}/{stats.totalDays}</Text>
                                <Text style={styles.statLabel}>Jours stables</Text>
                                <Text style={styles.statPercentage}>{stats.stablePercentage}%</Text>
                            </View>

                            <View style={styles.statCard}>
                                <Text style={styles.statValue}>{stats.avgMedicationPerDay}</Text>
                                <Text style={styles.statLabel}>Prises/jour (moy.)</Text>
                                <Text style={styles.statSubtext}>Médicament secours</Text>
                            </View>

                            <View style={styles.statCard}>
                                <Text style={styles.statValue}>{stats.avgWakeupsPerNight}</Text>
                                <Text style={styles.statLabel}>Réveils/nuit (moy.)</Text>
                                <Text style={styles.statSubtext}>Qualité du sommeil</Text>
                            </View>

                            <View style={[styles.statCard, styles.statCardFull]}>
                                <Text style={styles.statLabel}>Score de contrôle</Text>
                                <View style={styles.controlScoreContainer}>
                                    <Text style={[
                                        styles.controlScore,
                                        { color: stats.controlScore >= 70 ? '#4CAF50' : stats.controlScore >= 50 ? '#FFC107' : '#F44336' }
                                    ]}>
                                        {stats.controlScore}/100
                                    </Text>
                                    <View style={styles.controlScoreBar}>
                                        <View style={[
                                            styles.controlScoreFill,
                                            {
                                                width: `${stats.controlScore}%`,
                                                backgroundColor: stats.controlScore >= 70 ? '#4CAF50' : stats.controlScore >= 50 ? '#FFC107' : '#F44336'
                                            }
                                        ]} />
                                    </View>
                                </View>
                                <Text style={styles.controlScoreLabel}>
                                    {stats.controlScore >= 70 ? '✅ Excellent contrôle' : stats.controlScore >= 50 ? '⚠️ Contrôle modéré' : '❌ Contrôle insuffisant'}
                                </Text>
                            </View>
                        </View>
                    </View>
                )}

                {/* Moyennes des symptômes */}
                {stats && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🫁 Moyennes des symptômes</Text>

                        <View style={styles.symptomsList}>
                            <View style={styles.symptomItem}>
                                <View style={styles.symptomHeader}>
                                    <Text style={styles.symptomName}>😊 Toux</Text>
                                    <Text style={styles.symptomValue}>{stats.avgCough}/10</Text>
                                </View>
                                <View style={styles.symptomBar}>
                                    <View style={[styles.symptomBarFill, {
                                        width: `${(parseFloat(stats.avgCough) / 10) * 100}%`,
                                        backgroundColor: '#FF6384'
                                    }]} />
                                </View>
                            </View>

                            <View style={styles.symptomItem}>
                                <View style={styles.symptomHeader}>
                                    <Text style={styles.symptomName}>🫁 Essoufflement</Text>
                                    <Text style={styles.symptomValue}>{stats.avgBreathlessness}/10</Text>
                                </View>
                                <View style={styles.symptomBar}>
                                    <View style={[styles.symptomBarFill, {
                                        width: `${(parseFloat(stats.avgBreathlessness) / 10) * 100}%`,
                                        backgroundColor: '#36A2EB'
                                    }]} />
                                </View>
                            </View>

                            <View style={styles.symptomItem}>
                                <View style={styles.symptomHeader}>
                                    <Text style={styles.symptomName}>🎵 Sifflements</Text>
                                    <Text style={styles.symptomValue}>{stats.avgWheezing}/10</Text>
                                </View>
                                <View style={styles.symptomBar}>
                                    <View style={[styles.symptomBarFill, {
                                        width: `${(parseFloat(stats.avgWheezing) / 10) * 100}%`,
                                        backgroundColor: '#FFCE56'
                                    }]} />
                                </View>
                            </View>

                            <View style={styles.symptomItem}>
                                <View style={styles.symptomHeader}>
                                    <Text style={styles.symptomName}>😰 Oppression</Text>
                                    <Text style={styles.symptomValue}>{stats.avgChestTightness}/10</Text>
                                </View>
                                <View style={styles.symptomBar}>
                                    <View style={[styles.symptomBarFill, {
                                        width: `${(parseFloat(stats.avgChestTightness) / 10) * 100}%`,
                                        backgroundColor: '#4BC0C0'
                                    }]} />
                                </View>
                            </View>
                        </View>
                    </View>
                )}

                {/* Info Box */}
                <View style={styles.infoCard}>
                    <Text style={styles.infoIcon}>📊</Text>
                    <View style={styles.infoContent}>
                        <Text style={styles.infoTitle}>Graphiques interactifs</Text>
                        <Text style={styles.infoText}>
                            Les graphiques détaillés seront disponibles après l'installation complète des dépendances.
                        </Text>
                    </View>
                </View>

                {/* Bouton Export */}
                <TouchableOpacity style={styles.exportButton}>
                    <Text style={styles.exportIcon}>📄</Text>
                    <Text style={styles.exportText}>Exporter le rapport PDF</Text>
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
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#666666',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyIcon: {
        fontSize: 80,
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 12,
    },
    emptyText: {
        fontSize: 15,
        color: '#666666',
        textAlign: 'center',
        lineHeight: 22,
    },
    periodSelector: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 16,
        gap: 12,
    },
    periodButton: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
    },
    periodButtonActive: {
        borderColor: '#68D3C8',
        backgroundColor: '#F0FAF9',
    },
    periodButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666666',
    },
    periodButtonTextActive: {
        color: '#68D3C8',
    },
    section: {
        marginBottom: 24,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 16,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    statCard: {
        width: '48%',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    statCardFull: {
        width: '100%',
    },
    statValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#68D3C8',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 13,
        color: '#666666',
        marginBottom: 2,
    },
    statPercentage: {
        fontSize: 16,
        fontWeight: '600',
        color: '#4CAF50',
    },
    statSubtext: {
        fontSize: 11,
        color: '#999999',
    },
    controlScoreContainer: {
        marginVertical: 12,
    },
    controlScore: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    controlScoreBar: {
        height: 8,
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        overflow: 'hidden',
    },
    controlScoreFill: {
        height: '100%',
        borderRadius: 4,
    },
    controlScoreLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
        marginTop: 8,
    },
    symptomsList: {
        gap: 16,
    },
    symptomItem: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    symptomHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    symptomName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    symptomValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#68D3C8',
    },
    symptomBar: {
        height: 8,
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        overflow: 'hidden',
    },
    symptomBarFill: {
        height: '100%',
        borderRadius: 4,
    },
    infoCard: {
        backgroundColor: '#E3F2FD',
        marginHorizontal: 20,
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        marginBottom: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#2196F3',
    },
    infoIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    infoContent: {
        flex: 1,
    },
    infoTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    infoText: {
        fontSize: 13,
        color: '#666666',
        lineHeight: 18,
    },
    exportButton: {
        backgroundColor: '#68D3C8',
        marginHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    exportIcon: {
        fontSize: 20,
        marginRight: 8,
    },
    exportText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
