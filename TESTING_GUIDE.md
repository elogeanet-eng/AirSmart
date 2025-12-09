# Guide de test - AirSmart

## 🚀 Démarrage rapide

### 1. Lancer l'application
```bash
cd c:\AirSmart
npx expo start
```

### 2. Scanner le QR code
- Utilisez l'application **Expo Go** sur votre téléphone
- Scannez le QR code affiché dans le terminal

---

## 🧪 Scénarios de test

### Scénario 1: Inscription utilisateur LAMBDA

1. **Landing Page**
   - Cliquez sur "Créer un compte"

2. **Inscription**
   - Email: `test.lambda@example.com`
   - Mot de passe: `password123`
   - Confirmer mot de passe: `password123`
   - Cliquez sur "Continuer"

3. **Type d'utilisateur**
   - Sélectionnez "👤 Utilisateur lambda"
   - Cliquez sur "Continuer"

4. **Informations personnelles**
   - Prénom: `Jean`
   - Nom: `Kouassi`
   - Date de naissance: `15/03/1990`
   - Sexe: `Homme`
   - Ville: `Abidjan`
   - Quartier: `Cocody`
   - Téléphone: `0707123456`
   - Contact d'urgence nom: `Marie Kouassi`
   - Contact d'urgence tél: `0708654321`
   - Lien de parenté: `Conjoint(e)`
   - Cliquez sur "Continuer"

5. **Informations médicales**
   - Cliquez sur "Passer cette section" (optionnel pour lambda)

6. **Allergies**
   - Sélectionnez quelques allergies (ex: Pollen, Poussière)
   - OU cochez "Aucune allergie connue"
   - Cliquez sur "Continuer"

7. **Habitudes de vie**
   - Statut tabagique: `Non-fumeur (jamais fumé)`
   - Activité physique: `Jamais`
   - Cliquez sur "Continuer"

8. **Disclaimer**
   - Lisez l'avertissement
   - Cochez "J'ai compris et j'accepte"
   - Cliquez sur "Terminer l'inscription"

✅ **Résultat attendu**: Redirection vers l'écran Home (temporaire)

---

### Scénario 2: Inscription PATIENT ASTHMATIQUE

1. **Landing Page**
   - Cliquez sur "Créer un compte"

2. **Inscription**
   - Email: `patient.asthme@example.com`
   - Mot de passe: `password123`
   - Confirmer mot de passe: `password123`
   - Cliquez sur "Continuer"

3. **Type d'utilisateur**
   - Sélectionnez "🫁 Patient asthmatique"
   - Cliquez sur "Continuer"

4. **Informations personnelles**
   - Remplissez tous les champs (voir Scénario 1)
   - Cliquez sur "Continuer"

5. **Informations médicales** (OBLIGATOIRE pour patient)
   - Fréquence des crises: `1 à 3 fois par mois`
   - Cliquez sur "Continuer"

6. **Allergies**
   - Sélectionnez: `Pollen`, `Poussière`, `Fumée`
   - Cliquez sur "Continuer"

7. **Habitudes de vie**
   - Statut tabagique: `Non-fumeur`
   - Activité physique: `Parfois (essoufflement léger)`
   - Cliquez sur "Continuer"

8. **Traitement** (OBLIGATOIRE pour patient)
   - Traitement de fond: `Oui`
   - Nom: `Seretide`
   - Fréquence: `2 fois/jour (matin + soir)`
   - Médicament de secours: `Ventoline`
   - Cliquez sur "Continuer"

9. **Disclaimer**
   - Lisez l'avertissement médical
   - Cochez "J'ai compris et j'accepte"
   - Cliquez sur "Terminer l'inscription"

✅ **Résultat attendu**: Redirection vers l'écran Home (temporaire)

---

### Scénario 3: Test du bouton RETOUR

1. Commencez une inscription
2. À chaque étape, testez le bouton "← Retour"
3. Vérifiez que:
   - Les données saisies sont conservées
   - La navigation revient à l'écran précédent
   - Le flux est cohérent

---

### Scénario 4: Validation des formulaires

#### Test 1: Champs vides
1. Essayez de continuer sans remplir les champs obligatoires
2. ✅ Vérifiez que des messages d'erreur apparaissent en rouge

#### Test 2: Format invalide
1. **Date de naissance**: Entrez `32/13/2025` (invalide)
2. **Téléphone**: Entrez `123` (trop court)
3. **Email**: Entrez `test@` (invalide)
4. ✅ Vérifiez que la validation détecte les erreurs

#### Test 3: Mot de passe
1. Mot de passe: `123` (trop court)
2. Confirmation: `456` (différent)
3. ✅ Vérifiez les messages d'erreur

---

## 🔍 Points à vérifier

### Interface
- [ ] Les écrans s'affichent correctement
- [ ] Les couleurs sont cohérentes (turquoise #68D3C8)
- [ ] Les icônes émojis s'affichent
- [ ] Le scroll fonctionne sur tous les écrans
- [ ] Les boutons réagissent au toucher

### Fonctionnalités
- [ ] La sélection des options fonctionne
- [ ] Les champs de texte acceptent la saisie
- [ ] La validation affiche les erreurs
- [ ] Le bouton "Continuer" est désactivé si formulaire invalide
- [ ] Le bouton "Retour" fonctionne
- [ ] Les données sont passées d'un écran à l'autre

### Logique conditionnelle
- [ ] Lambda: Peut passer MedicalInfo
- [ ] Lambda: Va directement de Lifestyle à Disclaimer
- [ ] Patient: MedicalInfo est obligatoire
- [ ] Patient: Passe par Treatment avant Disclaimer
- [ ] Les disclaimers sont différents (Lambda vs Patient)

### Console
- [ ] Vérifiez les logs dans la console
- [ ] Les données sont affichées à chaque étape
- [ ] Pas d'erreurs JavaScript

---

## 🐛 Problèmes connus

### Si l'application ne démarre pas:
```bash
# Nettoyer le cache
npx expo start -c

# Réinstaller les dépendances
rm -rf node_modules
npm install
```

### Si les écrans ne s'affichent pas:
1. Vérifiez que tous les fichiers sont créés
2. Vérifiez les imports dans `App.js`
3. Redémarrez le serveur Expo

### Si la navigation ne fonctionne pas:
1. Vérifiez la console pour les erreurs
2. Vérifiez que `registrationData` est bien passé
3. Vérifiez le flux dans `App.js`

---

## 📱 Test sur différents appareils

### iOS
- [ ] iPhone SE (petit écran)
- [ ] iPhone 14 (écran standard)
- [ ] iPhone 14 Pro Max (grand écran)

### Android
- [ ] Petit appareil (5")
- [ ] Appareil standard (6")
- [ ] Grand appareil (6.5"+)

---

## ✅ Checklist de validation

### Avant de passer aux modules suivants:
- [ ] Tous les scénarios de test passent
- [ ] Aucune erreur dans la console
- [ ] L'interface est fluide
- [ ] Les données sont bien sauvegardées
- [ ] Le disclaimer est accepté
- [ ] L'onboarding se termine correctement

---

## 📞 Support

Si vous rencontrez des problèmes:
1. Vérifiez la console pour les erreurs
2. Consultez `IMPLEMENTATION_STATUS.md`
3. Vérifiez que toutes les dépendances sont installées

---

**Dernière mise à jour**: 2025-12-05
