# 🔧 GUIDE RAPIDE - Correction des Boutons

## ✅ Étape 1 : MainNavigator.js (DÉJÀ FAIT)
Le fichier `src/navigation/MainNavigator.js` a déjà été mis à jour.

## ⚠️ Étape 2 : HomeScreen.js (À FAIRE)

Ouvrez le fichier `src/screens/home/HomeScreen.js` et faites ces 5 modifications :

### Modification 1 : Ligne 14
**AVANT:**
```javascript
export default function HomeScreen() {
```

**APRÈS:**
```javascript
export default function HomeScreen({ navigateToTab }) {
```

---

### Modification 2 : Ligne ~130 (Bouton Saisir)
**AVANT:**
```javascript
<TouchableOpacity style={styles.actionCard}>
```

**APRÈS:**
```javascript
<TouchableOpacity 
    style={styles.actionCard}
    onPress={() => navigateToTab && navigateToTab('Saisie')}
>
```

---

### Modification 3 : Ligne ~141 (Bouton Historique)
**AVANT:**
```javascript
<TouchableOpacity style={styles.actionCard}>
```

**APRÈS:**
```javascript
<TouchableOpacity 
    style={styles.actionCard}
    onPress={() => navigateToTab && navigateToTab('Historique')}
>
```

---

### Modification 4 : Ligne ~152 (Bouton Éducation)
**AVANT:**
```javascript
<TouchableOpacity style={styles.actionCard}>
```

**APRÈS:**
```javascript
<TouchableOpacity 
    style={styles.actionCard}
    onPress={() => navigateToTab && navigateToTab('Education')}
>
```

---

### Modification 5 : Ligne ~187 (Bouton Urgence)
**AVANT:**
```javascript
<TouchableOpacity style={styles.emergencyButton}>
```

**APRÈS:**
```javascript
<TouchableOpacity 
    style={styles.emergencyButton}
    onPress={() => navigateToTab && navigateToTab('Urgences')}
>
```

---

## ✅ Résultat Attendu

Après ces modifications, tous les boutons fonctionneront :
- ✅ **Saisir mes symptômes** → Ouvre l'onglet Saisie
- ✅ **Mon historique** → Ouvre l'onglet Historique  
- ✅ **Éducation** → Ouvre l'onglet Éducation
- ✅ **Urgence** → Ouvre l'écran Urgences

---

## 🔄 Après les modifications

1. Sauvegardez le fichier
2. L'application Expo va se recharger automatiquement
3. Testez les boutons !

---

**Backup** : Une copie de sauvegarde a été créée dans `HomeScreen.backup.js` au cas où.
