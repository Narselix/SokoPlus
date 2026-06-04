# 🚀 Guide de Déploiement Soko+ (V2 ERP)

Votre application est maintenant prête pour la production. Suivez ces étapes pour la mettre en ligne.

## Étape 1 : Envoyer le code sur GitHub
Puisque vous avez déjà une version sur GitHub, utilisez ces commandes pour écraser l'ancien code par cette version professionnelle :

1. Ouvrez votre terminal.
2. Tapez ces commandes une par une :
   ```bash
   git add .
   git commit -m "🚀 Release V2: Infrastructure ERP Scolaire & Écosystème Numérique"
   git push origin main --force
   ```

## Étape 2 : Hébergement sur Firebase (App Hosting)
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. Sélectionnez votre projet.
3. Dans le menu de gauche, allez dans **Build** > **App Hosting**.
4. Cliquez sur **Démarrer**.
5. **IMPORTANT** : Votre projet doit être au forfait **Blaze** (paiement à l'usage). Cliquez sur "Changer le forfait" si nécessaire. Google offre des quotas gratuits généreux.
6. Connectez votre compte GitHub et sélectionnez votre dépôt.
7. Suivez les étapes par défaut. Firebase détectera automatiquement Next.js.

## Étape 3 : Configuration de l'IA (Genkit/Gemini)
Pour que les recommandations IA fonctionnent en ligne :
1. Dans la console Firebase, allez dans **App Hosting** > Votre application > **Settings** (Paramètres).
2. Ajoutez une variable d'environnement :
   - Clé : `GOOGLE_GENAI_API_KEY`
   - Valeur : *Votre clé API Google AI* (récupérée sur [Google AI Studio](https://aistudio.google.com/)).

## Étape 4 : Activation des services de données
Assurez-vous que ces services sont activés dans votre console Firebase :
- **Authentication** : Activez la méthode "Email/Mot de passe".
- **Firestore Database** : Cliquez sur "Créer une base de données".
- **Storage** : Cliquez sur "Démarrer" pour permettre l'envoi d'images (logos, cachets, produits).

---
*Félicitations ! Soko+ est maintenant le pilier numérique de votre communauté.*
