# Script PowerShell pour corriger les boutons du HomeScreen

$homeScreenPath = "c:\AirSmart\src\screens\home\HomeScreen.js"

Write-Host "🔧 Correction des boutons d'Actions Rapides..." -ForegroundColor Cyan

# Lire le fichier
$content = Get-Content $homeScreenPath -Raw

# 1. Modifier la signature de la fonction
$content = $content -replace 'export default function HomeScreen\(\) \{', 'export default function HomeScreen({ navigateToTab }) {'

# 2. Ajouter onPress au premier bouton (Saisir mes symptômes)
$content = $content -replace '(\s+)<TouchableOpacity style=\{styles\.actionCard\}>(\s+<View style=\{styles\.actionIcon\}>(\s+)<Text style=\{styles\.actionEmoji\}>📝<\/Text>)', '$1<TouchableOpacity style={styles.actionCard} onPress={() => navigateToTab && navigateToTab(''Saisie'')}>$2'

# 3. Ajouter onPress au deuxième bouton (Mon historique)
$content = $content -replace '(\s+)<TouchableOpacity style=\{styles\.actionCard\}>(\s+<View style=\{styles\.actionIcon\}>(\s+)<Text style=\{styles\.actionEmoji\}>📊<\/Text>)', '$1<TouchableOpacity style={styles.actionCard} onPress={() => navigateToTab && navigateToTab(''Historique'')}>$2'

# 3. Ajouter onPress au troisième bouton (Éducation)
$content = $content -replace '(\s+)<TouchableOpacity style=\{styles\.actionCard\}>(\s+<View style=\{styles\.actionIcon\}>(\s+)<Text style=\{styles\.actionEmoji\}>📚<\/Text>)', '$1<TouchableOpacity style={styles.actionCard} onPress={() => navigateToTab && navigateToTab(''Education'')}>$2'

# 4. Ajouter onPress au bouton Urgence
$content = $content -replace '(\s+)<TouchableOpacity style=\{styles\.emergencyButton\}>', '$1<TouchableOpacity style={styles.emergencyButton} onPress={() => navigateToTab && navigateToTab(''Urgences'')}'

# Sauvegarder
Set-Content -Path $homeScreenPath -Value $content -NoNewline

Write-Host "✅ Corrections appliquées avec succès!" -ForegroundColor Green
Write-Host ""
Write-Host "Les boutons suivants sont maintenant fonctionnels:" -ForegroundColor Yellow
Write-Host "  📝 Saisir mes symptômes → Onglet Saisie" -ForegroundColor White
Write-Host "  📊 Mon historique → Onglet Historique" -ForegroundColor White
Write-Host "  📚 Éducation → Onglet Éducation" -ForegroundColor White
Write-Host "  🚨 Urgence → Écran Urgences" -ForegroundColor White
Write-Host ""
Write-Host "Redémarrez l'application Expo pour voir les changements." -ForegroundColor Cyan
