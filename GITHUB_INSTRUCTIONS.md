# 🚀 Guide de Mise en Ligne Soko+ (Vercel)

Puisque Firebase Blaze nécessite une carte bancaire physique, voici comment mettre votre projet en ligne **GRATUITEMENT** sur Vercel. **Aucune carte Visa n'est requise !**

## Étape 1 : Obtenir votre clé pour l'IA (Gratuit)
L'IA de Soko+ a besoin d'une clé pour fonctionner en ligne.
1. Allez sur [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Cliquez sur **"Create API key"**.
3. Copiez la clé générée (elle commence par `AIza...`).

## Étape 2 : Envoyer les corrections sur GitHub
Tapez ces commandes dans votre terminal VS Code pour mettre à jour votre dépôt :
```bash
git add .
git commit -m "🚀 Correction finale build Vercel"
git push origin main
```

## Étape 3 : Lancer le déploiement sur Vercel
1. Allez sur votre tableau de bord [Vercel](https://vercel.com/dashboard).
2. Cliquez sur **"Add New..."** > **"Project"**.
3. Connectez votre compte GitHub si ce n'est pas fait.
4. Importez votre dépôt `Soko+`.
5. **Configuration cruciale** :
   - Ouvrez la section **Environment Variables**.
   - **Key** : `GOOGLE_GENAI_API_KEY`
   - **Value** : *Collez la clé obtenue à l'étape 1*
6. Cliquez sur **"Deploy"**.

## Pourquoi Vercel est gratuit ?
Vercel est optimisé pour Next.js. Contrairement à Firebase qui demande une carte pour "activer" les services avancés, Vercel vous laisse déployer gratuitement tant que votre trafic reste raisonnable (projets personnels).

---
*Félicitations ! Votre application est maintenant accessible par toute la communauté du Kivu.*