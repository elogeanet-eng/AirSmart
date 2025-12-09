import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
} from 'react-native';
import { educationalArticles, faqData } from '../../data/educationalContent';

export default function EducationScreen({ navigation }) {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedArticle, setSelectedArticle] = useState(null);
    const [showFAQ, setShowFAQ] = useState(false);
    const [expandedFAQ, setExpandedFAQ] = useState(null);

    const categories = [
        { id: 'all', label: 'Tout', icon: '📚' },
        { id: 'Bases', label: 'Bases', icon: '🫁' },
        { id: 'Prévention', label: 'Prévention', icon: '⚠️' },
        { id: 'Pratique', label: 'Pratique', icon: '📏' },
        { id: 'Urgence', label: 'Urgence', icon: '🚨' },
        { id: 'Vie quotidienne', label: 'Quotidien', icon: '😊' },
    ];

    const filteredArticles = selectedCategory === 'all'
        ? educationalArticles
        : educationalArticles.filter(article => article.category === selectedCategory);

    if (selectedArticle) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <ScrollView style={styles.container}>
                    {/* Header Article */}
                    <View style={styles.articleHeader}>
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => setSelectedArticle(null)}
                        >
                            <Text style={styles.backIcon}>←</Text>
                            <Text style={styles.backText}>Retour</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Article Content */}
                    <View style={styles.articleContainer}>
                        <Text style={styles.articleIcon}>{selectedArticle.icon}</Text>
                        <Text style={styles.articleTitle}>{selectedArticle.title}</Text>
                        <View style={styles.articleMeta}>
                            <Text style={styles.articleCategory}>{selectedArticle.category}</Text>
                            <Text style={styles.articleReadTime}>⏱️ {selectedArticle.readTime}</Text>
                        </View>
                        <Text style={styles.articleContent}>{selectedArticle.content}</Text>
                    </View>
                </ScrollView>
            </SafeAreaView>
        );
    }

    if (showFAQ) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <ScrollView style={styles.container}>
                    {/* Header FAQ */}
                    <View style={styles.header}>
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => setShowFAQ(false)}
                        >
                            <Text style={styles.backIcon}>←</Text>
                            <Text style={styles.backText}>Retour</Text>
                        </TouchableOpacity>
                        <Text style={styles.title}>❓ Questions Fréquentes</Text>
                        <Text style={styles.subtitle}>Trouvez des réponses rapides</Text>
                    </View>

                    {/* FAQ List */}
                    <View style={styles.section}>
                        {faqData.map((faq) => (
                            <TouchableOpacity
                                key={faq.id}
                                style={styles.faqCard}
                                onPress={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                            >
                                <View style={styles.faqHeader}>
                                    <Text style={styles.faqQuestion}>{faq.question}</Text>
                                    <Text style={styles.faqIcon}>
                                        {expandedFAQ === faq.id ? '▼' : '▶'}
                                    </Text>
                                </View>
                                {expandedFAQ === faq.id && (
                                    <Text style={styles.faqAnswer}>{faq.answer}</Text>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>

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
                    <Text style={styles.title}>📚 Éducation</Text>
                    <Text style={styles.subtitle}>Apprenez sur votre santé</Text>
                </View>

                {/* Conseil du jour */}
                <View style={styles.tipOfTheDay}>
                    <Text style={styles.tipIcon}>💡</Text>
                    <View style={styles.tipContent}>
                        <Text style={styles.tipTitle}>Conseil du jour</Text>
                        <Text style={styles.tipText}>
                            Saison des pluies : Attention aux moisissures dans la maison. Aérez bien et nettoyez les zones humides.
                        </Text>
                    </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.quickActions}>
                    <TouchableOpacity
                        style={styles.quickActionCard}
                        onPress={() => setShowFAQ(true)}
                    >
                        <Text style={styles.quickActionIcon}>❓</Text>
                        <Text style={styles.quickActionText}>FAQ</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.quickActionCard}>
                        <Text style={styles.quickActionIcon}>🎥</Text>
                        <Text style={styles.quickActionText}>Vidéos</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.quickActionCard}>
                        <Text style={styles.quickActionIcon}>📝</Text>
                        <Text style={styles.quickActionText}>Déclencheurs</Text>
                    </TouchableOpacity>
                </View>

                {/* Categories */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.categoriesContainer}
                    contentContainerStyle={styles.categoriesContent}
                >
                    {categories.map((category) => (
                        <TouchableOpacity
                            key={category.id}
                            style={[
                                styles.categoryChip,
                                selectedCategory === category.id && styles.categoryChipActive
                            ]}
                            onPress={() => setSelectedCategory(category.id)}
                        >
                            <Text style={styles.categoryIcon}>{category.icon}</Text>
                            <Text style={[
                                styles.categoryLabel,
                                selectedCategory === category.id && styles.categoryLabelActive
                            ]}>
                                {category.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Articles */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Articles</Text>
                    {filteredArticles.map((article) => (
                        <TouchableOpacity
                            key={article.id}
                            style={styles.articleCard}
                            onPress={() => setSelectedArticle(article)}
                        >
                            <View style={styles.articleIconContainer}>
                                <Text style={styles.articleCardIcon}>{article.icon}</Text>
                            </View>
                            <View style={styles.articleCardContent}>
                                <Text style={styles.articleCardTitle}>{article.title}</Text>
                                <View style={styles.articleCardMeta}>
                                    <Text style={styles.articleCardCategory}>{article.category}</Text>
                                    <Text style={styles.articleCardReadTime}>⏱️ {article.readTime}</Text>
                                </View>
                            </View>
                            <Text style={styles.articleCardArrow}>→</Text>
                        </TouchableOpacity>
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
    tipOfTheDay: {
        backgroundColor: '#FFF9E6',
        marginHorizontal: 20,
        marginTop: 16,
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        borderLeftWidth: 4,
        borderLeftColor: '#FFC107',
    },
    tipIcon: {
        fontSize: 32,
        marginRight: 12,
    },
    tipContent: {
        flex: 1,
    },
    tipTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 6,
    },
    tipText: {
        fontSize: 14,
        color: '#666666',
        lineHeight: 20,
    },
    quickActions: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginTop: 20,
        gap: 12,
    },
    quickActionCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    quickActionIcon: {
        fontSize: 32,
        marginBottom: 8,
    },
    quickActionText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    categoriesContainer: {
        marginTop: 20,
        marginBottom: 16,
    },
    categoriesContent: {
        paddingHorizontal: 20,
        gap: 8,
    },
    categoryChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    categoryChipActive: {
        backgroundColor: '#F0FAF9',
        borderColor: '#68D3C8',
    },
    categoryIcon: {
        fontSize: 18,
        marginRight: 6,
    },
    categoryLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666666',
    },
    categoryLabelActive: {
        color: '#68D3C8',
    },
    section: {
        paddingHorizontal: 20,
        marginTop: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 12,
    },
    articleCard: {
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
    articleIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#F0FAF9',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    articleCardIcon: {
        fontSize: 28,
    },
    articleCardContent: {
        flex: 1,
    },
    articleCardTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 6,
    },
    articleCardMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    articleCardCategory: {
        fontSize: 12,
        color: '#68D3C8',
        fontWeight: '600',
    },
    articleCardReadTime: {
        fontSize: 12,
        color: '#999999',
    },
    articleCardArrow: {
        fontSize: 20,
        color: '#68D3C8',
        marginLeft: 8,
    },
    articleHeader: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 16,
        backgroundColor: '#FFFFFF',
    },
    articleContainer: {
        paddingHorizontal: 20,
        paddingVertical: 24,
    },
    articleIcon: {
        fontSize: 64,
        textAlign: 'center',
        marginBottom: 16,
    },
    articleTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 12,
        textAlign: 'center',
    },
    articleMeta: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
        marginBottom: 24,
    },
    articleCategory: {
        fontSize: 14,
        color: '#68D3C8',
        fontWeight: '600',
    },
    articleReadTime: {
        fontSize: 14,
        color: '#999999',
    },
    articleContent: {
        fontSize: 16,
        color: '#1A1A1A',
        lineHeight: 26,
    },
    faqCard: {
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
    faqHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    faqQuestion: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
        marginRight: 12,
    },
    faqIcon: {
        fontSize: 14,
        color: '#68D3C8',
    },
    faqAnswer: {
        marginTop: 12,
        fontSize: 15,
        color: '#666666',
        lineHeight: 24,
    },
});
