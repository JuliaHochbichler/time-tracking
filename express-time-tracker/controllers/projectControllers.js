import pool from '../db.js'

// Alle Projekte bekommen
export const getAllProjects = async (req, res, next) => {
    const limit = parseInt(req.query.limit);
    try {
        let result;
        if (!isNaN(limit) && limit > 0) {
            result = await pool.query('SELECT * FROM projects LIMIT $1', [limit]);
        } else {
            result = await pool.query('SELECT * FROM projects');
        }
        res.status(200).json(result.rows);
    }
    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Abrufen der Projekte: ' + error.message;
        next(error);
    }
};

// Ein Projekt bekommen 
export const getOneProject = async (req, res, next) => {
    const id = parseInt(req.params.id);
    try {
        const result = await pool.query('SELECT * FROM projects WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            const error = new Error(`Kein Projekt mit ID ${id} gefunden`);
            error.status = 404;
            return next(error);
        }

        res.status(200).json(result.rows[0]);
    }
    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Abrufen des Projektes: ' + error.message;
        next(error);
    }
};


// Ein Projekt aktualisieren
export const updateProject = async (req, res, next) => {
    const id = parseInt(req.params.id);
    const { name, description, start_time, end_time } = req.body;

    try {
        const check = await pool.query('SELECT * FROM projects WHERE id = $1', [id]);
        if (!check.rows.length) {
            const error = new Error(`Kein Projekt mit der ID ${id} gefunden`);
            error.status = 404;
            return next(error);
        }

        const result = await pool.query(
            `UPDATE projects
            SET name = COALESCE($1, name),
                description = COALESCE($2, description),
                start_time = COALESCE($3, start_time),
                end_time = COALESCE($4, end_time)
            WHERE id = $5
            RETURNING *`,
            [name, description, start_time, end_time, id]
        );

        res.status(200).json(result.rows[0]);
    }
    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Aktualisieren des Projektes: ' + error.message;
        next(error);
    }
};

// Ein Projekt hinzufügen
export const addProject = async (req, res, next) => {
    const { name, description, start_time, end_time } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO projects (name, description, start_time, end_time) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, description, start_time, end_time]
        );

        res.status(201).json(result.rows[0]);
    }
    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Erstellen des Projekts: ' + error.message;
        next(error);
    }
};

// Ein Projekt löschen
export const deleteProject = async (req, res, next) => {
    const id = parseInt(req.params.id);

    try {
        const check = await pool.query('SELECT * FROM projects WHERE id = $1', [id]);
        if (!check.rows.length) {
            const error = new Error(`Kein Projekt mit der ID ${id} gefunden`);
            error.status = 404;
            return next(error);
        }

        const result = await pool.query(
            'DELETE FROM projects WHERE id = $1 RETURNING *',
            [id]
        );

        res.status(200).json(result.rows[0]);
    }
    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Löschen des Projekts: ' + error.message;
        next(error);
    }
};
