import Router from 'express';
import { validateJWT } from '../middlewares/validateToken.js';
import { validateRole } from '../middlewares/validateRole.js';
import { validateInputs } from '../middlewares/validateInputs.js';
import { upload } from '../middlewares/upload.js';
import { body, param } from 'express-validator';
import { validateTags } from '../helpers/tags.js';
import { deleteModel, getModels, postModel, updateModel } from '../controllers/controllersModels.js';

const router = Router();

router.get('/', getModels);

router.post('/', [
    validateJWT,
    validateRole('user'),
    upload.single('file'),
    body('background_color', 'Invalid color (use #RRGGBB).').optional().trim().isHexColor(),
    body('tags', 'You can add up to 32 tags, with a maximum of 16 characters each.').optional().isString().custom(validateTags),
    validateInputs
], postModel);

router.delete('/:id', [
    validateJWT,
    validateRole('user', 'admin'),
    param('id', 'Invalid model id.').isInt({min: 1}),
    validateInputs,
], deleteModel);

router.patch('/:id', [
    validateJWT,
    validateRole('user', 'admin'),
    param('id', 'Invalid model id.').isInt({min: 1}),
    body('background_color', 'Invalid color (use #RRGGBB).').trim().isHexColor(),
    body('tags', 'You can add up to 32 tags, with a maximum of 16 characters each.').optional().isString().custom(validateTags),
    validateInputs
], updateModel);

export default router;