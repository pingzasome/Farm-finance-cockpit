import express from 'express';
import { createSeason, deleteSeason, getSeason, getSeasons, updateSeason } from '../controllers/seasonController.js';

const router = express.Router();

router.route('/').get(getSeasons).post(createSeason);
router.route('/:id').get(getSeason).put(updateSeason).delete(deleteSeason);

export default router;
