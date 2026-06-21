# 🚀 Guide de Déploiement Final Soko+

Suivez ces étapes pour mettre votre projet en ligne GRATUITEMENT.

## Étape 1 : Obtenir votre clé IA (Gratuit)
1. Allez sur [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Cliquez sur **"Create API key"**.
3. Copiez la clé (`AIza...`).

## Étape 2 : Envoyer les corrections sur GitHub
Ouvrez votre terminal dans le dossier du projet et tapez :
```bash
git add .
git commit -m "🚀 Final build fix for Vercel"
git push origin main
```

## Étape 3 : Configurer Vercel
1. Allez sur votre projet dans le tableau de bord Vercel.
2. Allez dans **Settings** > **Environment Variables**.
3. Ajoutez la variable suivante :
   - **Key** : `GOOGLE_GENAI_API_KEY`
   - **Value** : (Votre clé copiée à l'étape 1)
4. Allez dans l'onglet **Deployments**, cliquez sur les trois petits points à droite du dernier déploiement échoué et choisissez **Redeploy**.

## 💡 Pourquoi ça bloquait ?
- **Conflit de route** : Next.js était perdu entre deux pages d'accueil.
- **OpenTelemetry** : Genkit avait besoin de modules supplémentaires pour le traçage sur Vercel.

---
*Développé pour la communauté du Kivu.*