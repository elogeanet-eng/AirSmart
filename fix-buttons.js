const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'screens', 'home', 'HomeScreen.js');

console.log('🔧 Correction du fichier HomeScreen.js...');

// Lire le fichier
let content = fs.readFileSync(filePath, 'utf8');

// 1. Modifier la signature de la fonction
content = content.replace(
    'export default function HomeScreen() {',
    'export default function HomeScreen({ navigateToTab }) {'
);

// 2. Trouver et remplacer les TouchableOpacity dans la section Actions rapides
// Bouton Saisir (avec emoji 📝)
content = content.replace(
    /<TouchableOpacity style=\{styles\.actionCard\}>\s*<View style=\{styles\.actionIcon\}>\s*<Text style=\{styles\.actionEmoji\}>📝<\/Text>/,
    '<TouchableOpacity style={styles.actionCard} onPress={() => navigateToTab && navigateToTab(\'Saisie\')}>\n                        <View style={styles.actionIcon}>\n                            <Text style={styles.actionEmoji}>📝</Text>'
);

// Bouton Historique (avec emoji 📊)
content = content.replace(
    /<TouchableOpacity style=\{styles\.actionCard\}>\s*<View style=\{styles\.actionIcon\}>\s*<Text style=\{styles\.actionEmoji\}>📊<\/Text>/,
    '<TouchableOpacity style={styles.actionCard} onPress={() => navigateToTab && navigateToTab(\'Historique\')}>\n                        <View style={styles.actionIcon}>\n                            <Text style={styles.actionEmoji}>📊</Text>'
);

// Bouton Éducation (avec emoji 📚)
content = content.replace(
    /<TouchableOpacity style=\{styles\.actionCard\}>\s*<View style=\{styles\.actionIcon\}>\s*<Text style=\{styles\.actionEmoji\}>📚<\/Text>/,
    '<TouchableOpacity style={styles.actionCard} onPress={() => navigateToTab && navigateToTab(\'Education\')}>\n                        <View style={styles.actionIcon}>\n                            <Text style={styles.actionEmoji}>📚</Text>'
);

// 3. Bouton Urgence
content = content.replace(
    /<TouchableOpacity style=\{styles\.emergencyButton\}>/,
    '<TouchableOpacity style={styles.emergencyButton} onPress={() => navigateToTab && navigateToTab(\'Urgences\')}>'
);

// Sauvegarder
fs.writeFileSync(filePath, content, 'utf8');

console.log('✅ Fichier corrigé avec succès!');
console.log('');
console.log('Les boutons suivants sont maintenant fonctionnels:');
console.log('  📝 Saisir mes symptômes → Onglet Saisie');
console.log('  📊 Mon historique → Onglet Historique');
console.log('  📚 Éducation → Onglet Éducation');
console.log('  🚨 Urgence → Écran Urgences');
console.log('');
console.log('L\'application Expo va se recharger automatiquement.');
