import multer from 'multer';
import path from 'path';

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const allowedTypes = ['model/gltf-binary', 'application/octet-stream'];
    const isGLB = path.extname(file.originalname).toLowerCase() === '.glb';

    if (isGLB && allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        const error = new Error(`${file.mimetype} not allowed. Use .glb instead.`);
        error.status = 400;
        cb(error, false);
    }
};

export const upload = multer({
    storage,
    fileFilter,
    limits: {fileSize: 512 * 1024}
});