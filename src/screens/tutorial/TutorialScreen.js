import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const tutorialSlides = [
    {
        id: 1,
        icon: '🏠',
        title: 'Bienvenue sur AirSmart',
        description: 'Votre compagnon intelligent pour mieux gérer votre asthme ou BPCO au quotidien.',
        color: '#68D3C8',
    },
    {
        id: 2,
        icon: '📝',
        title: 'Suivez vos symptômes',
        description: 'Enregistrez vos symptômes quotidiens en quelques secondes. L\'application analyse vos données pour vous aider.',
        color: '#4CAF50',
    },
    {
        id: 3,
        icon: '📊',
        title: 'Score de risque intelligent',
        description: 'Recevez un score de risque personnalisé basé sur vos symptômes, votre traitement et l\'environnement.',
        color: '#FFC107',
    },
    {
        id: 4,
        icon: '⚠️',
        title: 'Alertes précoces',
        description: 'Soyez prévenu avant une crise potentielle. Agissez à temps pour éviter les complications.',
        color: '#FF9800',
    },
    {
        id: 5,
        icon: '📚',
        title: 'Apprenez et progressez',
        description: 'Accédez à des articles éducatifs, des conseils personnalisés et une FAQ complète.',
        color: '#2196F3',
    },
    {
        id: 6,
        icon: '🎯',
        title: 'Prêt à commencer ?',
        description: 'Créez votre profil pour bénéficier d\'une expérience personnalisée adaptée à vos besoins.',
        color: '#68D3C8',
    },
];

export default function TutorialScreen({ onComplete }) {
    const [currentSlide, setCurrentSlide] = useState(0);

    const handleNext = () => {
        if (currentSlide < tutorialSlides.length - 1) {
            setCurrentSlide(currentSlide + 1);
        } else {
            onComplete();
        }
    };

    const handleSkip = () => {
        onComplete();
    };

    const slide = tutorialSlides[currentSlide];

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: slide.color + '15' }]}>
            {/* Skip Button */}
            {currentSlide < tutorialSlides.length - 1 && (
                <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                    <Text style={styles.skipText}>Passer</Text>
                </TouchableOpacity>
            )}

            {/* Content */}
            <View style={styles.content}>
                <View style={[styles.iconContainer, { backgroundColor: slide.color }]}>
                    <Text style={styles.icon}>{slide.icon}</Text>
                </View>

                <Text style={styles.title}>{slide.title}</Text>
                <Text style={styles.description}>{slide.description}</Text>
            </View>

            {/* Pagination Dots */}
            <View style={styles.pagination}>
                {tutorialSlides.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            {
                                backgroundColor: index === currentSlide ? slide.color : '#E0E0E0',
                                width: index === currentSlide ? 24 : 8,
                            }
                        ]}
                    />
                ))}
            </View>

            {/* Navigation Button */}
            <TouchableOpacity
                style={[styles.nextButton, { backgroundColor: slide.color }]}
                onPress={handleNext}
            >
                <Text style={styles.nextButtonText}>
                    {currentSlide === tutorialSlides.length - 1 ? 'Commencer' : 'Suivant'}
                </Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
    },
    skipButton: {
        alignSelf: 'flex-end',
        paddingVertical: 12,
        paddingHorizontal: 20,
        marginTop: 10,
    },
    skipText: {
        fontSize: 16,
        color: '#666666',
        fontWeight: '600',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    iconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    icon: {
        fontSize: 64,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1A1A1A',
        textAlign: 'center',
        marginBottom: 16,
    },
    description: {
        fontSize: 16,
        color: '#666666',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 20,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 40,
        gap: 8,
    },
    dot: {
        height: 8,
        borderRadius: 4,
        transition: 'all 0.3s',
    },
    nextButton: {
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    nextButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
});
