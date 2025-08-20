import pool from '../db.js'


export const getSpentTime = async (req, res, next) => {
    try {
        let result;
        result = await pool.query('SELECT ROUND(SUM(EXTRACT(EPOCH FROM end_time - start_time)) / 3600, 2) AS hours_today FROM tasks WHERE start_time::date = CURRENT_DATE;');

        res.json({ hours: result.rows[0].hours_today || 0 });
    }

    catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim  Laden der Zeit' + error.message;
        next(error);
    }
};

export const getProjectNames = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT name FROM projects ORDER BY name ASC');
    const names = result.rows.map(row => row.name); // Nur ein Array mit Namen
    res.status(200).json(names);
  } catch (error) {
    error.status = error.status || 500;
    error.message = 'Fehler beim Abrufen der Projektnamen: ' + error.message;
    next(error);
  }
};
