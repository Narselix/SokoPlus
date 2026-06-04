# 🚀 Guide de Déploiement Soko+ (V2 ERP)

Votre application est maintenant prête pour la production. Si vous rencontrez des problèmes de carte bancaire avec Firebase Blaze, utilisez l'Option B (Vercel).

## Étape 1 : Envoyer le code sur GitHub
Puisque vous avez déjà une version sur GitHub, utilisez ces commandes pour mettre à jour votre dépôt :

1. Ouvrez votre terminal.
2. Tapez ces commandes une par une :
   ```bash
   git add .
   git commit -m "🚀 Release V2: Infrastructure ERP Scolaire & Écosystème Numérique"
   git push origin main --force
   ```

---

## 🟢 Option A : Hébergement sur Firebase (Nécessite une carte bancaire)
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. Allez dans **Build** > **App Hosting**.
3. Connectez votre GitHub et suivez les étapes.
4. **Note** : Nécessite le forfait Blaze. Si votre carte est refusée (erreur OR_CCR_104), passez à l'Option B ci-dessous.

---

## 🔵 Option B : Hébergement sur Vercel (GRATUIT et SANS CARTE)
C'est la solution la plus simple si vous n'avez pas de carte de crédit acceptée par Google.

1. Créez un compte gratuit sur [Vercel.com](https://vercel.com/) (utilisez votre compte GitHub).
2. Cliquez sur **"Add New"** > **"Project"**.
3. Importez votre dépôt GitHub `Soko+`.
4. Dans **Environment Variables**, ajoutez votre clé IA :
   - Key : `GOOGLE_GENAI_API_KEY`
   - Value : *Votre clé API Google AI*
5. Cliquez sur **Deploy**. C'est terminé !

---

## Étape Finale : Configuration Firebase
Peu importe l'option choisie, assurez-vous que ces services sont activés dans votre console Firebase :
- **Authentication** : Activez "Email/Mot de passe".
- **Firestore Database** : Créez la base de données.
- **Storage** : Activez-le pour les images.
- **Domaines autorisés** : Dans Authentication > Settings, ajoutez l'URL de votre site Vercel ou Firebase pour que la connexion fonctionne.

---
*Félicitations ! Soko+ est maintenant accessible partout.*
