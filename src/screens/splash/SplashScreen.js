import React, { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    SafeAreaView,
} from 'react-native';

export default function SplashScreen({ onLoadComplete }) {
    useEffect(() => {
        // Simuler le chargement des ressources
        const timer = setTimeout(() => {
            if (onLoadComplete) {
                onLoadComplete();
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, [onLoadComplete]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                {/* Logo/Icon */}
                <View style={styles.logoContainer}>
                    <Text style={styles.logo}>🫁</Text>
                </View>

                {/* App Name */}
                <Text style={styles.appName}>AirSmart</Text>
                <Text style={styles.tagline}>Respirez mieux, vivez mieux</Text>

                {/* Loading Indicator */}
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#68D3C8" />
                    <Text style={styles.loadingText}>Chargement...</Text>
                </View>

                {/* Version */}
                <Text style={styles.version}>Version 1.3.0</Text>

                {/* Footer */}
                <Text style={styles.footer}>Développé par SANOVIA</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    logoContainer: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: '#68D3C8',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 8,
    },
    logo: {
        fontSize: 80,
    },
    appName: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 8,
    },
    tagline: {
        fontSize: 16,
        color: '#666666',
        marginBottom: 60,
        textAlign: 'center',
    },
    loadingContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    loadingText: {
        marginTop: 12,
        fontSize: 14,
        color: '#999999',
    },
    version: {
        position: 'absolute',
        bottom: 60,
        fontSize: 12,
        color: '#999999',
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        fontSize: 14,
        color: '#68D3C8',
        fontWeight: '600',
    },
});
