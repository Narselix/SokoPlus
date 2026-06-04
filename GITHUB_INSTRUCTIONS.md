# 🚀 Guide de Mise en Ligne Soko+ (Vercel)

Puisque Firebase Blaze nécessite une carte bancaire physique, voici comment mettre votre projet en ligne **GRATUITEMENT** sur Vercel.

## Étape 1 : Obtenir votre clé pour l'IA (Gratuit)
L'IA de Soko+ a besoin d'une clé pour fonctionner en ligne.
1. Allez sur [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Cliquez sur **"Create API key"**.
3. Copiez la clé générée (gardez-la précieusement).

## Étape 2 : Envoyer les corrections sur GitHub
Tapez ces commandes dans votre terminal VS Code pour mettre à jour votre dépôt existant :
```bash
git add .
git commit -m "🚀 Correction icônes et préparation Vercel"
git push origin main
```

## Étape 3 : Lancer le déploiement sur Vercel
1. Allez sur votre tableau de bord [Vercel](https://vercel.com/dashboard).
2. Cliquez sur **"Add New..."** > **"Project"**.
3. Cliquez sur **"Continue with GitHub"** si votre compte n'est pas lié.
4. Dans la liste, cherchez votre dépôt `Soko+` et cliquez sur **"Import"**.
5. **Configuration cruciale** :
   - Ouvrez la section **Environment Variables**.
   - **Key** : `GOOGLE_GENAI_API_KEY`
   - **Value** : *Collez la clé obtenue à l'étape 1*
6. Cliquez sur **"Deploy"**.

## Étape 4 : Configurer Firebase
Une fois le site en ligne (ex: `soko-plus.vercel.app`) :
1. Allez dans la [Console Firebase](https://console.firebase.google.com/).
2. **Authentication** > **Settings** > **Authorized Domains**.
3. Ajoutez l'URL de votre site Vercel. *C'est obligatoire pour que la connexion fonctionne.*

---
*Félicitations ! Votre application est maintenant accessible par toute la communauté du Kivu.*
