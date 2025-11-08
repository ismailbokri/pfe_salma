const multer = require('multer');
const path = require('path');

// Configuration du stockage
const storage = multer.memoryStorage();

// Filtrage des types de fichiers autorisés
const fileFilter = (req, file, cb) => {
const allowedTypes = [
'.pdf',
'.doc',
'.docx',
'.ppt',
'.pptx',
'.xls',
'.xlsx',
'.txt',
'.par', 
'.zip' 
];

const ext = path.extname(file.originalname).toLowerCase();

if (allowedTypes.includes(ext)) {
cb(null, true);
} else {
cb(new Error('Type de fichier non autorisé : ' + ext));
}
};

const uploadFile = multer({
storage,
fileFilter,
limits: {
fileSize: 20 * 1024 * 1024 // 20 Mo max
}
});

module.exports = uploadFile;