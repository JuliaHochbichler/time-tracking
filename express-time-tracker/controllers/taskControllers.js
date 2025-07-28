import pool from '../db.js'

//Alle Tasks bekommen
export const getAllTasks = async (req, res, next) => {
    const limit = parseInt(req.query.limit)
    try {
        let result;
        if (!isNaN(limit) && limit > 0) {
            result = await pool.query('SELECT * FROM tasks LIMIT $1', [limit])
        } else {
            result = await pool.query('SELECT * from tasks')
        }
        res.status(200).json(result.rows)
    }
    catch (error) {
        console.error('Fehler beim Abrufen der Tasks:', error.message);
        res.status(500).json({ error: 'Fehler beim Abrufen der Daten' });
    }
}

// Einen Task bekommen
export const getOneTask = async (req, res, next) => {
    const id = parseInt(req.params.id);
    try {
        const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: `Kein Task mit ID ${id} gefunden` });
        }

        res.status(200).json(result.rows[0]);
    }
    catch (error) {
        console.error('Fehler beim Abrufen der Tasks:', error.message);
        res.status(500).json({ error: 'Fehler beim Abrufen der Daten' });
    }
}

// Einen Task aktualisiereren
export const updateTask = async (req, res, next) => {
    const id = parseInt(req.params.id)
    const { name, start_time, end_time, project_id } = req.body;

    try {
        const check = await pool.query('SELECT * FROM tasks WHERE id = $1', [id])
        if (!check.rows.length) {
            const error = new Error(`There are no tasks with id ${id}`)
            error.status = 404;
            return next(error)
        }

        const result = await pool.query(
            `UPDATE tasks
            SET name = COALESCE($1, name),
            start_time = COALESCE($2, start_time),
            end_time = COALESCE($3, end_time),
            project_id = COALESCE($4, project_id)
            WHERE id = $5
            RETURNING *`,
            [name, start_time, end_time, project_id, id]
        );

        res.status(200).json(result.rows[0])
    }
    catch (error) {
        console.error('Fehler beim Abrufen der Tasks:', error.message);
        res.status(500).json({ error: 'Fehler beim Aktualisieren der Daten' });
    }
}

// Einen Task hinzufügen
export const newTask = async (req, res, next) => {
    const { name, description, start_time, end_time, project_id } = req.body;
    try {
        const result = await pool.query('INSERT into tasks (name, description, start_time, end_time, project_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',[name, description, start_time, end_time, project_id])


        res.status(201).json(result.rows[0])
    }
    catch (error) {
        console.error('Fehler beim Erstellen des Tasks:', error.message);
        res.status(500).json({ error: 'Fehler beim Erstellen des Tasks' });
    }
}

// Einen Task löschen
export const deleteTask = async (req, res, next) => {

    const id = parseInt(req.params.id)

    try {
        const check = await pool.query('SELECT * FROM tasks WHERE id = $1', [id])
        if (!check.rows.length) {
            const error = new Error(`There are no tasks with id ${id}`)
            error.status = 404;
            return next(error)
        }
        const result = await pool.query(
            'DELETE FROM tasks WHERE id = $1 RETURNING *',
            [id]
        );

        res.status(200).json(result.rows[0])
    }
    catch (error) {
        console.error('Fehler beim Abrufen der Tasks:', error.message);
        res.status(500).json({ error: 'Fehler beim Aktualisieren der Daten' });
    }
}