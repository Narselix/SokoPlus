const fs = require('fs');
const path = require('path');

console.log('🔧 Post-build : Correction manuelle du manifest...');

// Chemins critiques qui causent souvent des erreurs ENOENT sur Vercel
const manifestPaths = [
  '.next/server/app/(dashboard)/page_client-reference-manifest.js',
  '.next/server/app/dashboard/page_client-reference-manifest.js',
  '.next/server/pages/_app_client-reference-manifest.js'
];

manifestPaths.forEach(relativePath => {
  const fullPath = path.join(process.cwd(), relativePath);
  const dir = path.dirname(fullPath);
  
  // Créer le dossier s'il n'existe pas
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Dossier créé : ${dir}`);
  }
  
  // Créer un manifest minimal si le fichier est manquant
  if (!fs.existsSync(fullPath)) {
    const content = `module.exports = {
  __esModule: true,
  default: {}
};`;
    fs.writeFileSync(fullPath, content);
    console.log(`✅ Manifest de secours créé : ${relativePath}`);
  }
});

console.log('✅ Correction du manifest terminée');