# 🚀 Guide de Déploiement Soko+ sur Vercel (Gratuit)

Suivez ces étapes pour mettre votre projet en ligne sans carte bancaire.

## Étape 1 : Obtenir votre clé pour l'IA (Gratuit)
1. Allez sur [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Cliquez sur **"Create API key"**.
3. Copiez la clé (elle commence par `AIza...`).

## Étape 2 : Envoyer les corrections sur GitHub
Ouvrez votre terminal et tapez exactement ceci :
```bash
git add .
git commit -m "🚀 Fix build conflict and opentelemetry"
git push origin main
```

## Étape 3 : Connecter GitHub à Vercel
1. Allez sur [https://vercel.com/new](https://vercel.com/new).
2. Cliquez sur **"Continue with GitHub"**.
3. Autorisez Vercel à accéder à vos dépôts.
4. Sélectionnez votre projet **"Soko+"** et cliquez sur **"Import"**.

## Étape 4 : Configuration Cruciale
Avant de cliquer sur "Deploy" dans Vercel :
1. Ouvrez la section **Environment Variables**.
2. **Key** : `GOOGLE_GENAI_API_KEY`
3. **Value** : (Collez la clé obtenue à l'étape 1)
4. Cliquez sur **"Add"**.
5. Cliquez enfin sur **"Deploy"**.

---
*Si vous voyez une erreur "Everything up-to-date" lors du git push, assurez-vous d'avoir bien enregistré les fichiers modifiés par l'IA avant de taper les commandes.*
