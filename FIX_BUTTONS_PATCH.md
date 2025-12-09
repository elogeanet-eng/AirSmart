# 🔧 Patch pour les boutons d'Actions Rapides

## Problème
Les boutons "Actions rapides" dans HomeScreen ne fonctionnent pas car ils n'ont pas de `onPress`.

## Solution

### Étape 1 : Modifier HomeScreen.js

Changez la ligne 14 de :
```javascript
export default function HomeScreen() {
```

À :
```javascript
export default function HomeScreen({ navigateToTab }) {
```

### Étape 2 : Ajouter onPress aux boutons

**Bouton "Saisir mes symptômes" (ligne ~130):**
```javascript
<TouchableOpacity 
    style={styles.actionCard}
    onPress={() => navigateToTab && navigateToTab('Saisie')}
>
```

**Bouton "Mon historique" (ligne ~141):**
```javascript
<TouchableOpacity 
    style={styles.actionCard}
    onPress={() => navigateToTab && navigateToTab('Historique')}
>
```

**Bouton "Éducation" (ligne ~152):**
```javascript
<TouchableOpacity 
    style={styles.actionCard}
    onPress={() => navigateToTab && navigateToTab('Education')}
>
```

### Étape 3 : Modifier le bouton Urgence (ligne ~187)

```javascript
<TouchableOpacity 
    style={styles.emergencyButton}
    onPress={() => navigateToTab && navigateToTab('Urgences')}
>
    <Text style={styles.emergencyIcon}>🚨</Text>
    <Text style={styles.emergencyText}>Urgence</Text>
</TouchableOpacity>
```

## Vérification

Après ces modifications :
- ✅ Le bouton "Saisir mes symptômes" → Ouvre l'onglet Saisie
- ✅ Le bouton "Mon historique" → Ouvre l'onglet Historique
- ✅ Le bouton "Éducation" → Ouvre l'onglet Éducation
- ✅ Le bouton "Urgence" → Ouvre l'écran Urgences

## Fichiers modifiés
1. `src/navigation/MainNavigator.js` ✅ (Déjà fait)
2. `src/screens/home/HomeScreen.js` ⚠️ (À faire manuellement)

---

**Note** : MainNavigator.js a déjà été mis à jour avec la fonction `navigateToTab` et l'import de `EmergencyScreen`.
