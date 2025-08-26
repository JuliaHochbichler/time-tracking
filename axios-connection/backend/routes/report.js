import express from 'express';

import { getProjectNames, getProjectHours, getTaskHours} from '../controllers/reportingControllers.js';

const router = express.Router();

router.get('/', getProjectNames);

router.get('/hours', getProjectHours);

router.get('/task-hours', getTaskHours);

export default router;