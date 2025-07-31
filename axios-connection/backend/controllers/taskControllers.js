import pool from '../db.js'

// Alle Tasks bekommen
export const getAllTasks = async (req, res, next) => {
    const limit = parseInt(req.query.limit);
    try {
        let result;
        if (!isNaN(limit) && limit > 0) {
            result = await pool.query('SELECT * FROM tasks LIMIT $1', [limit]);
        } else {
            result = await pool.query('SELECT * FROM tasks');
        }
        res.status(200).json(result.rows);
    }
    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Abrufen der Tasks: ' + error.message;
        next(error);
    }
};


// Einen Task bekommen
export const getOneTask = async (req, res, next) => {
    const id = parseInt(req.params.id);

    try {
        const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            const error = new Error(`Kein Task mit der ID ${id} gefunden`);
            error.status = 404;
            return next(error);
        }

        res.status(200).json(result.rows[0]);
    }
    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Abrufen des Tasks: ' + error.message;
        next(error);
    }
};


// Einen Task aktualisieren
export const updateTask = async (req, res, next) => {
    const id = parseInt(req.params.id);
    const { name, start_time, end_time, project_id, completed } = req.body;

    try {
        const check = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
        if (!check.rows.length) {
            const error = new Error(`Kein Task mit der ID ${id} gefunden`);
            error.status = 404;
            return next(error);
        }

        const result = await pool.query(
            `UPDATE tasks
            SET name = COALESCE($1, name),
                start_time = COALESCE($2, start_time),
                end_time = COALESCE($3, end_time),
                project_id = COALESCE($4, project_id),
                completed = COALESCE($5, completed)
            WHERE id = $6
            RETURNING *`,
            [name, start_time, end_time, project_id, completed, id]
        );

        res.status(200).json(result.rows[0]);
    }
    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Aktualisieren des Tasks: ' + error.message;
        next(error);
    }
};


// Einen Task hinzufügen
export const newTask = async (req, res, next) => {
    const { name, description, start_time, end_time, project_id, completed } = req.body;

    try {
        const result = await pool.query(
            'INSERT INTO tasks (name, description, start_time, end_time, project_id, completed) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [name, description, start_time, end_time, project_id, completed]
        );

        res.status(201).json(result.rows[0]);
    }
    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Erstellen des Tasks: ' + error.message;
        next(error);
    }
};


// Einen Task löschen
export const deleteTask = async (req, res, next) => {
    const id = parseInt(req.params.id);

    try {
        const check = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
        if (!check.rows.length) {
            const error = new Error(`Kein Task mit der ID ${id} gefunden`);
            error.status = 404;
            return next(error);
        }

        const result = await pool.query(
            'DELETE FROM tasks WHERE id = $1 RETURNING *',
            [id]
        );

        res.status(200).json(result.rows[0]);
    }
    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Löschen des Tasks: ' + error.message;
        next(error);
    }
};

// Einen Task als completed makieren
export const completeTask = async (req, res, next) => {
    const id = parseInt(req.params.id);
    const {completed} = req.body;
;

    try {
        const check = await pool.query('SELECT completed FROM tasks WHERE id = $1', [id]);
        if (!check.rows.length) {
            const error = new Error(`Kein Task mit der ID ${id} gefunden`);
            error.status = 404;
            return next(error);
        }
        const result = await pool.query(
            'UPDATE tasks SET completed = $1 WHERE id = $2 RETURNING *',
            [completed, id])
        res.status(200).json(result.rows[0]);
    }
    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Abschließen des Tasks: ' + error.message;
        next(error);
    }
}
