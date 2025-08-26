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
        const result = await pool.query(
            'SELECT id, name FROM projects ORDER BY name ASC'
        );
        res.status(200).json(result.rows); // [{id, name}, ...]
    } catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Abrufen der Projektnamen: ' + error.message;
        next(error);
    }
};


export const getProjectHours = async (req, res, next) => {
    try {
        const { start, end } = req.query;
        if (!start || !end) {
            const err = new Error('Bitte "start" und "end" als YYYY-MM-DD angeben.');
            err.status = 400;
            throw err;
        }

        const result = await pool.query(
            `
      WITH bounds AS (
        SELECT $1::date AS start_date,
               ($2::date + INTERVAL '1 day') AS end_exclusive
      ),
      agg AS (
        SELECT
          t.project_id,
          SUM(
            GREATEST(
              0,
              EXTRACT(EPOCH FROM
                LEAST(COALESCE(t.end_time, NOW()), b.end_exclusive)
                - GREATEST(t.start_time, b.start_date)
              )
            )
          ) / 3600.0 AS hours
        FROM tasks t
        JOIN bounds b ON TRUE
        WHERE t.start_time < b.end_exclusive
          AND COALESCE(t.end_time, NOW()) > b.start_date
        GROUP BY t.project_id
      )
      SELECT
        p.id,
        p.name,
        ROUND(COALESCE(a.hours, 0), 2) AS hours
      FROM projects p
      LEFT JOIN agg a ON a.project_id = p.id
      ORDER BY p.name;
      `,
            [start, end]
        );

        return res.status(200).json(result.rows); // [{ id, name, hours }]
    } catch (error) {
        console.error('getProjectHours failed:', error);
        error.status = error.status || 500;
        error.message = 'Fehler beim Abrufen der Projektstunden: ' + error.message;
        next(error);
    }
};

export const getTaskHours = async (req, res, next) => {
    try {
        const { projectId, start, end } = req.query;

        if (!projectId || !start || !end) {
            const err = new Error('Bitte "projectId", "start" und "end" angeben (YYYY-MM-DD).');
            err.status = 400;
            return next(err);
        }

        const result = await pool.query(
            `
      WITH bounds AS (
  SELECT $2::date AS start_date,
         ($3::date + INTERVAL '1 day') AS end_exclusive
)
SELECT
  t.id AS task_id,
  t.name AS task_name,
  COALESCE(
    ROUND(
      SUM(
        GREATEST(
          0,
          EXTRACT(EPOCH FROM
            LEAST(COALESCE(t.end_time, NOW()), b.end_exclusive)
            - GREATEST(t.start_time, b.start_date))
        )
      ) / 3600.0, 2
    ), 0
  ) AS hours
FROM tasks t
JOIN bounds b ON TRUE
WHERE t.project_id = $1
GROUP BY t.id, t.name
ORDER BY task_name ASC;

      `,
            [projectId, start, end]
        );

        res.status(200).json(result.rows); // [{task_id, task_name, hours}]
    } catch (error) {
        error.status = error.status || 500;
        error.message = 'Fehler beim Abrufen der Task-Stunden: ' + error.message;
        next(error);
    }
};
