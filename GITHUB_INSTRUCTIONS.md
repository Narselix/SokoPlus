# 🚀 Guide de Mise en Ligne Soko+ (Vercel)

Puisque Firebase Blaze a refusé votre carte, voici comment mettre votre projet en ligne **GRATUITEMENT** sur Vercel.

## Étape 1 : Envoyer le code sur GitHub
Tapez ces commandes dans votre terminal VS Code :
```bash
git add .
git commit -m "🚀 Préparation finale pour Vercel"
git push origin main --force
```

---

## Étape 2 : Lancer le déploiement sur Vercel
1. Allez sur votre tableau de bord [Vercel](https://vercel.com/dashboard).
2. Cliquez sur le bouton **"Add New..."** (en haut à droite) puis sur **"Project"**.
3. **Connecter GitHub** :
   - Cliquez sur le bouton **"Install"** ou **"Continue with GitHub"** si votre compte n'est pas lié.
   - Donnez l'autorisation à Vercel d'accéder à vos dépôts.
4. Dans la liste qui apparaît, cherchez votre dépôt `Soko+` et cliquez sur **"Import"**.
5. **Configuration importante** :
   - Dans la section **Environment Variables**, ajoutez :
     - Key : `GOOGLE_GENAI_API_KEY`
     - Value : *Copiez votre clé API Google AI ici*
6. Cliquez sur le bouton bleu **"Deploy"**.

---

## Étape 3 : Configurer Firebase pour le nouveau site
Une fois que Vercel vous donne votre URL (ex: `https://soko-plus.vercel.app`) :
1. Allez dans votre [Console Firebase](https://console.firebase.google.com/).
2. Allez dans **Authentication** > **Settings** > **Authorized Domains**.
3. Cliquez sur **"Add domain"** et collez l'URL de votre site Vercel.
   *C'est obligatoire pour que la connexion fonctionne sur le site en ligne.*

---
*Félicitations ! Votre application est maintenant accessible par tout le monde au Kivu et ailleurs.*
