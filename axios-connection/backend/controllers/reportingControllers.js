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