import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function TestPersonalInfoScreen({ navigation, route }) {
    const { email, password, userType } = route.params || {};

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🎉 Navigation réussie !</Text>
            <Text style={styles.subtitle}>Écran PersonalInfo</Text>

            <View style={styles.dataBox}>
                <Text style={styles.dataLabel}>Email :</Text>
                <Text style={styles.dataValue}>{email || 'Non défini'}</Text>

                <Text style={styles.dataLabel}>Type d'utilisateur :</Text>
                <Text style={styles.dataValue}>{userType || 'Non défini'}</Text>
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.goBack()}
            >
                <Text style={styles.buttonText}>← Retour</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0FAF9',
        padding: 20,
        justifyContent: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#002B49',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 18,
        color: '#758A99',
        textAlign: 'center',
        marginBottom: 40,
    },
    dataBox: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 12,
        marginBottom: 20,
    },
    dataLabel: {
        fontSize: 14,
        color: '#758A99',
        marginTop: 12,
    },
    dataValue: {
        fontSize: 16,
        color: '#002B49',
        fontWeight: '600',
        marginTop: 4,
    },
    button: {
        backgroundColor: '#68D3C8',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});