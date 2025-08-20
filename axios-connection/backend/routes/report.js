import express from 'express';

import { getProjectNames} from '../controllers/reportingControllers.js';

const router = express.Router();

router.get('/', getProjectNames);

export default router;