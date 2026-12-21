import Router from 'express'
import { upload } from '../middlewares/upload.js';
import { getModels, postModel } from '../controllers/controllersModel.js';

const router = Router();

router.get('/', getModels);
router.post('/', [upload.single('file')], postModel);

export default router;