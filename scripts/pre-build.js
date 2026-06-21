const fs = require('fs');
const path = require('path');

console.log('🔧 Pré-build : Nettoyage des anciens artefacts...');

const folders = [
  '.next',
  'node_modules/.cache'
];

folders.forEach(folder => {
  const folderPath = path.join(process.cwd(), folder);
  if (fs.existsSync(folderPath)) {
    try {
        fs.rmSync(folderPath, { recursive: true, force: true });
        console.log(`✅ Supprimé : ${folder}`);
    } catch (e) {
        console.warn(`⚠️ Impossible de supprimer ${folder} : ${e.message}`);
    }
  }
});

console.log('✅ Pré-build terminé');