import express from 'express';
import {getAllTasks, getOneTask, updateTask, newTask, deleteTask, completeTask} from '../controllers/taskControllers.js'
import { addProject, deleteProject, getAllProjects, getOneProject, updateProject, completeProject} from '../controllers/projectControllers.js';
import {getSpentTime} from '../controllers/reportingControllers.js'

const router = express.Router();

// Taskroutes
// Alle Tasks bekommen
router.get('/tasks', getAllTasks);
// Einen Task bekommen
router.get('/tasks/:id', getOneTask);
// Einen Task aktualisiereren
router.patch('/tasks/:id',updateTask);
// Einen Task hinzufügen
router.post('/tasks', newTask);
// Einen Task löschen
router.delete('/tasks/:id', deleteTask);
// Einen Task abschließen
router.patch('/tasks/:id', completeTask)


// Projektroutes
// Alle Projekte bekommen
router.get('/projects', getAllProjects);
// Ein Projekt bekommen
router.get('/projects/:id', getOneProject);
// Ein Projekt aktualisiereren
router.patch('/projects/:id', updateProject);
// Ein Project hinzufügen
router.post('/projects', addProject);
// Ein Projekt löschen
router.delete('/projects/:id', deleteProject);
// Ein Projekt abschließen
router.patch('/projects/:id', completeProject)


// Tageszeit bekommen
router.post('/', getSpentTime)

export default router;
