import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Calcule le score de risque de crise respiratoire (0-100)
 * Basé sur plusieurs facteurs:
 * - Symptômes récents (50%)
 * - Utilisation médicament de secours (20%)
 * - Mesures objectives (15%)
 * - Réveils nocturnes (10%)
 * - Tendance (5%)
 */

export const calculateRiskScore = async () => {
    try {
        // Récupérer l'historique des symptômes
        const historyData = await AsyncStorage.getItem('symptomsHistory');
        if (!historyData) {
            return {
                score: 0,
                level: 'low',
                message: 'Aucune donnée disponible. Commencez par saisir vos symptômes.',
                color: '#4CAF50',
                icon: '🟢'
            };
        }

        const history = JSON.parse(historyData);
        if (history.length === 0) {
            return {
                score: 0,
                level: 'low',
                message: 'Aucune donnée disponible.',
                color: '#4CAF50',
                icon: '🟢'
            };
        }

        // Prendre les 7 derniers jours
        const recentData = history.slice(-7);
        const latestEntry = recentData[recentData.length - 1];

        // 1. Score basé sur les symptômes (50 points max)
        const symptomsScore = calculateSymptomsScore(latestEntry.symptoms);

        // 2. Score basé sur l'utilisation du médicament de secours (20 points max)
        const medicationScore = calculateMedicationScore(latestEntry.rescueMedication);

        // 3. Score basé sur les mesures objectives (15 points max)
        const objectiveScore = calculateObjectiveScore(latestEntry.peakFlow, latestEntry.spO2);

        // 4. Score basé sur les réveils nocturnes (10 points max)
        const sleepScore = calculateSleepScore(latestEntry.nightWakeups);

        // 5. Score basé sur la tendance (5 points max)
        const trendScore = calculateTrendScore(recentData);

        // Score total
        const totalScore = Math.min(100, Math.round(
            symptomsScore + medicationScore + objectiveScore + sleepScore + trendScore
        ));

        // Déterminer le niveau et le message
        const riskLevel = getRiskLevel(totalScore);

        // Sauvegarder le score dans l'historique
        await saveRiskScore(totalScore, riskLevel);

        return riskLevel;

    } catch (error) {
        console.error('❌ Erreur lors du calcul du score de risque:', error);
        return {
            score: 0,
            level: 'low',
            message: 'Erreur lors du calcul.',
            color: '#4CAF50',
            icon: '🟢'
        };
    }
};

/**
 * Calcule le score basé sur les symptômes (max 50 points)
 */
const calculateSymptomsScore = (symptoms) => {
    if (!symptoms) return 0;

    const { cough, breathlessness, wheezing, chestTightness } = symptoms;

    // Moyenne des symptômes (0-10)
    const avgSymptoms = (cough + breathlessness + wheezing + chestTightness) / 4;

    // Convertir en score sur 50
    return (avgSymptoms / 10) * 50;
};

/**
 * Calcule le score basé sur l'utilisation du médicament de secours (max 20 points)
 */
const calculateMedicationScore = (rescueMedication) => {
    if (!rescueMedication) return 0;

    // 0 prises = 0 points
    // 1 prise = 5 points
    // 2 prises = 10 points
    // 3 prises = 15 points
    // 4+ prises = 20 points
    const scores = { 0: 0, 1: 5, 2: 10, 3: 15 };
    return rescueMedication >= 4 ? 20 : (scores[rescueMedication] || 0);
};

/**
 * Calcule le score basé sur les mesures objectives (max 15 points)
 */
const calculateObjectiveScore = (peakFlow, spO2) => {
    let score = 0;

    // SpO2 (10 points max)
    if (spO2) {
        if (spO2 < 90) score += 10;  // Critique
        else if (spO2 < 92) score += 8;
        else if (spO2 < 94) score += 5;
        else if (spO2 < 96) score += 2;
        // >= 96 = 0 points (normal)
    }

    // Peak Flow (5 points max)
    // Note: Nécessiterait la meilleure valeur personnelle pour comparaison
    // Pour l'instant, on utilise des valeurs de référence générales
    if (peakFlow) {
        if (peakFlow < 200) score += 5;  // Très bas
        else if (peakFlow < 300) score += 3;
        else if (peakFlow < 400) score += 1;
        // >= 400 = 0 points (acceptable)
    }

    return Math.min(15, score);
};

/**
 * Calcule le score basé sur les réveils nocturnes (max 10 points)
 */
const calculateSleepScore = (nightWakeups) => {
    if (!nightWakeups) return 0;

    // 0 réveils = 0 points
    // 1 réveil = 3 points
    // 2 réveils = 6 points
    // 3+ réveils = 10 points
    const scores = { 0: 0, 1: 3, 2: 6 };
    return nightWakeups >= 3 ? 10 : (scores[nightWakeups] || 0);
};

/**
 * Calcule le score basé sur la tendance des 7 derniers jours (max 5 points)
 */
const calculateTrendScore = (recentData) => {
    if (recentData.length < 2) return 0;

    // Comparer les 3 derniers jours avec les 3 précédents
    const recent3 = recentData.slice(-3);
    const previous3 = recentData.slice(-6, -3);

    if (previous3.length === 0) return 0;

    // Moyenne des symptômes pour chaque période
    const avgRecent = calculateAvgSymptoms(recent3);
    const avgPrevious = calculateAvgSymptoms(previous3);

    // Si tendance à la hausse
    if (avgRecent > avgPrevious) {
        const increase = avgRecent - avgPrevious;
        return Math.min(5, increase * 0.5);  // Max 5 points
    }

    return 0;
};

/**
 * Calcule la moyenne des symptômes pour une période
 */
const calculateAvgSymptoms = (data) => {
    if (data.length === 0) return 0;

    const total = data.reduce((sum, entry) => {
        const { cough, breathlessness, wheezing, chestTightness } = entry.symptoms;
        return sum + (cough + breathlessness + wheezing + chestTightness) / 4;
    }, 0);

    return total / data.length;
};

/**
 * Détermine le niveau de risque basé sur le score
 */
const getRiskLevel = (score) => {
    if (score >= 81) {
        return {
            score,
            level: 'critical',
            label: 'TRÈS ÉLEVÉ',
            message: '🚨 Risque critique détecté ! Consultez un médecin IMMÉDIATEMENT.',
            recommendations: [
                '🚨 CONSULTEZ UN MÉDECIN IMMÉDIATEMENT',
                '📞 Numéro urgence CI: 185 (SAMU) ou 180 (Pompiers)',
                '✅ Prenez votre médicament de secours MAINTENANT',
                '✅ Asseyez-vous, respirez calmement',
                '✅ Contactez votre proche d\'urgence',
                '⚠️ Si essoufflement sévère au repos → ALLEZ AUX URGENCES'
            ],
            color: '#F44336',
            icon: '🔴',
            bgColor: '#FFEBEE'
        };
    } else if (score >= 61) {
        return {
            score,
            level: 'high',
            label: 'ÉLEVÉ',
            message: '⚠️ ATTENTION : Risque élevé de crise dans les prochains jours',
            recommendations: [
                '✅ Prenez IMMÉDIATEMENT votre traitement de fond si oublié',
                '✅ Évitez toute exposition aux déclencheurs',
                '✅ Restez en intérieur si pollution élevée',
                '✅ Préparez votre médicament de secours',
                '✅ Informez votre entourage',
                '📞 Conseil: Contactez votre médecin si symptômes persistent'
            ],
            color: '#FF9800',
            icon: '🟠',
            bgColor: '#FFF3E0'
        };
    } else if (score >= 31) {
        return {
            score,
            level: 'moderate',
            label: 'MODÉRÉ',
            message: '⚠️ Risque modéré détecté. Surveillez vos symptômes de près.',
            recommendations: [
                'Prenez bien votre traitement de fond',
                'Évitez les déclencheurs connus (fumée, poussière...)',
                'Ayez votre médicament de secours avec vous',
                'Limitez les efforts physiques intenses'
            ],
            color: '#FFC107',
            icon: '🟡',
            bgColor: '#FFFDE7'
        };
    } else {
        return {
            score,
            level: 'low',
            label: 'FAIBLE',
            message: 'Votre état est stable aujourd\'hui. Continuez ainsi ! 😊',
            recommendations: [
                'Continuez à prendre votre traitement régulièrement',
                'Maintenez vos bonnes habitudes',
                'Restez vigilant aux déclencheurs'
            ],
            color: '#4CAF50',
            icon: '🟢',
            bgColor: '#E8F5E9'
        };
    }
};

/**
 * Sauvegarde le score de risque dans l'historique
 */
const saveRiskScore = async (score, riskLevel) => {
    try {
        const historyData = await AsyncStorage.getItem('riskScores');
        const history = historyData ? JSON.parse(historyData) : [];

        history.push({
            date: new Date().toISOString(),
            score,
            level: riskLevel.level,
            label: riskLevel.label
        });

        // Garder seulement les 90 derniers jours
        const trimmedHistory = history.slice(-90);

        await AsyncStorage.setItem('riskScores', JSON.stringify(trimmedHistory));
        console.log('✅ Score de risque sauvegardé:', score);
    } catch (error) {
        console.error('❌ Erreur lors de la sauvegarde du score:', error);
    }
};

/**
 * Récupère l'historique des scores de risque
 */
export const getRiskHistory = async (days = 30) => {
    try {
        const historyData = await AsyncStorage.getItem('riskScores');
        if (!historyData) return [];

        const history = JSON.parse(historyData);
        return history.slice(-days);
    } catch (error) {
        console.error('❌ Erreur lors de la récupération de l\'historique:', error);
        return [];
    }
};

/**
 * Vérifie si une alerte doit être envoyée
 */
export const shouldSendAlert = async () => {
    try {
        const riskLevel = await calculateRiskScore();

        // Envoyer une alerte si risque élevé ou critique
        if (riskLevel.level === 'high' || riskLevel.level === 'critical') {
            return {
                shouldAlert: true,
                riskLevel
            };
        }

        return {
            shouldAlert: false,
            riskLevel
        };
    } catch (error) {
        console.error('❌ Erreur lors de la vérification des alertes:', error);
        return {
            shouldAlert: false,
            riskLevel: null
        };
    }
};
