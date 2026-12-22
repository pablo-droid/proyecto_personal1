import Router from 'express'
import { validateJWT } from '../middlewares/validateToken.js';
import { validateRole } from '../middlewares/validateRole.js';
import { validateInputs } from '../middlewares/validateInputs.js';
import { upload } from '../middlewares/upload.js';
import { body } from 'express-validator';
import { getModels, postModel } from '../controllers/controllersModel.js';

const router = Router();

router.get('/', getModels);

router.post('/', [
    validateJWT,
    validateRole('user'),
    upload.single('file'),
    body('background_color', 'Invalid color (use #RRGGBB).').optional().trim().isHexColor(),
    validateInputs
], postModel);

export default router;