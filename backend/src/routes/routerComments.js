import Router from 'express';
import { body, param } from 'express-validator';
import { validateJWT } from '../middlewares/validateToken.js';
import { validateRole } from '../middlewares/validateRole.js';
import { validateInputs } from '../middlewares/validateInputs.js';
import { deleteComment, getComments, postComment } from '../controllers/controllersComments.js';

const router = Router();

router.get('/:id', [
    param('id', 'Invalid model id.').isInt({ min: 1 }),
    validateInputs
], getComments);

router.post('/:id', [
    validateJWT,
    validateRole('user'),
    param('id', 'Invalid model id.').isInt({ min: 1 }),
    body('content', 'Comment must be between 1 and 255 characters').isString().isLength({ min: 1, max: 255 }),
    validateInputs
], postComment);

router.delete('/:id', [
    validateJWT,
    validateRole('admin'),
    param('id', 'Invalid comment id.').isInt({ min: 1 }),
    validateInputs
], deleteComment);

export default router;