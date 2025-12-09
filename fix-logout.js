const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'App.js');

console.log('🔧 Correction de la déconnexion dans App.js...');

// Lire le fichier
let content = fs.readFileSync(filePath, 'utf8');

// Trouver la position après le premier useEffect
const searchText = `    }, [isAuthenticated, hasCompletedOnboarding, loading, currentScreen]);`;

// Texte à ajouter
const newUseEffect = `
    // Réinitialiser l'écran à 'Landing' lors de la déconnexion
    useEffect(() => {
        if (!isAuthenticated && !hasCompletedOnboarding && !loading) {
            console.log('🔄 Déconnexion détectée - Retour au Landing');
            setCurrentScreen('Landing');
            setRegistrationData({});
        }
    }, [isAuthenticated, hasCompletedOnboarding, loading]);`;

// Vérifier si la modification n'a pas déjà été faite
if (content.includes('Réinitialiser l\'écran à \'Landing\' lors de la déconnexion')) {
    console.log('⚠️  La modification a déjà été appliquée.');
} else {
    // Remplacer
    content = content.replace(searchText, searchText + newUseEffect);

    // Sauvegarder
    fs.writeFileSync(filePath, content, 'utf8');

    console.log('✅ Modification appliquée avec succès!');
    console.log('');
    console.log('Maintenant, quand l\'utilisateur se déconnecte:');
    console.log('  ✅ Il retourne au LandingScreen');
    console.log('  ✅ Les données d\'inscription sont effacées');
    console.log('  ✅ Il peut se reconnecter ou créer un nouveau compte');
}
