import express from 'express';
import { createGarden, deleteGarden, getGarden, getGardens, updateGarden } from '../controllers/gardenController.js';

const router = express.Router();

router.route('/').get(getGardens).post(createGarden);
router.route('/:id').get(getGarden).put(updateGarden).delete(deleteGarden);

export default router;
