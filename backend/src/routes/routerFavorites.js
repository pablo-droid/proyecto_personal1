import Router from 'express';
import { param } from 'express-validator';
import { validateJWT } from '../middlewares/validateToken.js';
import { validateInputs } from '../middlewares/validateInputs.js';
import { validateRole } from '../middlewares/validateRole.js';
import { getFavoriteIds, getFavorites, toggleFavorite } from '../controllers/controllersFavorites.js';

const router = Router();

router.get('/', [
    validateJWT,
    validateRole('user'),
], getFavorites);

router.get('/ids', [
    validateJWT,
    validateRole('user'),
], getFavoriteIds);

router.post('/:id', [
    validateJWT,
    validateRole('user'),
    param('id', 'Invalid model id.').isInt({min: 1}),
    validateInputs,
], toggleFavorite);

export default router;