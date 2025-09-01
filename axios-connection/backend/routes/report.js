import express from 'express';

import { getProjectNames, getProjectHours, getTaskHours, exportTasksCsv} from '../controllers/reportingControllers.js';

const router = express.Router();

router.get('/', getProjectNames);

router.get('/hours', getProjectHours);

router.get('/task-hours', getTaskHours);

router.get('/tasks-csv', exportTasksCsv);

export default router;