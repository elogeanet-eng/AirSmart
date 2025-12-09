# 🔍 Guide de Débogage - Affichage du Nom Utilisateur

## Problème
Le nom de l'utilisateur ne s'affiche pas dans la page d'accueil (HomeScreen).

## Diagnostic

### Étape 1 : Vérifier les logs
Regardez dans la console Expo les messages suivants :
```
👤 Données utilisateur dans HomeScreen: ...
👤 Prénom: ...
```

### Étape 2 : Vérifier AsyncStorage
Les données utilisateur doivent être stockées dans AsyncStorage avec la clé `'user'`.

Ouvrez la console et tapez :
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';
AsyncStorage.getItem('user').then(data => console.log('User data:', JSON.parse(data)));
```

### Étape 3 : Structure attendue des données
Les données utilisateur doivent avoir cette structure :
```javascript
{
  "email": "user@example.com",
  "password": "...",
  "userType": "asthma",
  "personalInfo": {
    "firstName": "Jean",      // ← C'est ce qu'on cherche !
    "lastName": "Dupont",
    "dateOfBirth": "1990-01-01",
    "gender": "male",
    "city": "Abidjan",
    "district": "Cocody",
    "phone": "+225...",
    "emergencyContact": {
      "name": "...",
      "phone": "..."
    }
  },
  // ... autres données
}
```

## Solutions

### Solution 1 : Recompléter l'onboarding
1. Allez dans Paramètres ⚙️
2. Cliquez sur "Se déconnecter"
3. Reconnectez-vous
4. Complétez à nouveau le profil

### Solution 2 : Vérifier le code de PersonalInfoScreen
Le fichier `src/screens/profile/PersonalInfoScreen.js` doit sauvegarder les données correctement dans `DisclaimerScreen.js` :

```javascript
// Dans DisclaimerScreen.js, ligne ~80
const completeOnboarding = async () => {
    const fullUserData = {
        ...registrationData,
        // Vérifier que personalInfo est bien inclus
        personalInfo: registrationData.personalInfo
    };
    
    await completeOnboarding(fullUserData);
};
```

### Solution 3 : Forcer le rechargement
1. Fermez complètement l'app Expo Go
2. Redémarrez le serveur Expo :
   ```bash
   # Arrêter (Ctrl+C)
   # Relancer
   npx expo start --clear
   ```
3. Rouvrez l'app

### Solution 4 : Vérifier AuthContext
Le fichier `src/context/AuthContext.js` doit charger les données au démarrage :

```javascript
// Ligne ~27-31
if (storedUser) {
    const userData = JSON.parse(storedUser);
    setUser(userData);  // ← Vérifier que c'est bien appelé
    setIsAuthenticated(true);
    console.log('✅ Utilisateur chargé:', userData.personalInfo?.firstName);
}
```

## Test manuel

Ajoutez ce code temporairement dans `HomeScreen.js` après la ligne 15 :

```javascript
// DEBUG TEMPORAIRE
useEffect(() => {
    console.log('=== DEBUG HOMESCREEN ===');
    console.log('User:', user);
    console.log('personalInfo:', user?.personalInfo);
    console.log('firstName:', user?.personalInfo?.firstName);
    console.log('=======================');
}, [user]);
```

Puis regardez les logs dans la console Expo.

## Vérification rapide

Dans `HomeScreen.js`, ligne 59-61, le code devrait être :

```javascript
<Text style={styles.userName}>
    {user?.personalInfo?.firstName || user?.firstName || 'Utilisateur'} 👋
</Text>
```

## Si rien ne fonctionne

Créez un utilisateur de test manuellement :

```javascript
// Dans App.js ou AuthContext.js, ajoutez temporairement :
useEffect(() => {
    const testUser = {
        email: 'test@test.com',
        personalInfo: {
            firstName: 'Jean',
            lastName: 'Test'
        }
    };
    AsyncStorage.setItem('user', JSON.stringify(testUser));
    AsyncStorage.setItem('hasCompletedOnboarding', 'true');
}, []);
```

Puis redémarrez l'app.

## Résultat attendu

Vous devriez voir dans la page d'accueil :
```
Bonjour,
Jean 👋
```

Au lieu de :
```
Bonjour,
Utilisateur 👋
```

---

**Si le problème persiste, envoyez-moi les logs de la console !**
