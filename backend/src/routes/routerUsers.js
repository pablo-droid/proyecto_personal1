import Router from 'express';
import { body, param } from 'express-validator';
import { validateInputs } from '../middlewares/validateInputs.js';
import { validateRole } from '../middlewares/validateRole.js';
import { validateJWT } from '../middlewares/validateToken.js';
import { createUser, deleteUser, getCurrentUser, getUsers, loginUser, logoutUser } from '../controllers/controllersUsers.js';

const router = Router();

router.post('/new', [
    body('username', 'Invalid user name.').trim().isLength({min: 3, max: 32}).matches(/^[a-zA-Z][a-zA-Z0-9_-]*$/),
    body('password', 'Password must be between 8 and 64 characters.').trim().isLength({min: 8, max: 64}),
    validateInputs
], createUser);

router.delete('/:id', [
    validateJWT,
    validateRole('user', 'admin'),
    param('id', 'Invalid user id.').isInt(),
    validateInputs
], deleteUser);

router.post('/login', [
    body('username', 'User name required.').trim().notEmpty(),
    body('password', 'Password required.').trim().notEmpty(),
    validateInputs
], loginUser);

router.post('/logout', logoutUser);

router.get('/self', validateJWT, getCurrentUser);

router.get('/', [
    validateJWT,
    validateRole('admin')
], getUsers);

export default router;