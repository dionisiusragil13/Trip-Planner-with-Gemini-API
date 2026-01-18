import express from 'express';
import { planner } from '../controller/trip.controller.js';

const router = express.Router();

router.post('/generate-plan', planner);

export default router;