INSERT INTO projects (name, description, start_time, end_time)
VALUES ('Projekt 1', 'Time-Tracker Webseite', '2025-07-01 08:00', '2025-08-01 17:00');

INSERT INTO projects (name, description, start_time, end_time)
VALUES ('Projekt 2', 'Time-Tracker Datenbank', '2025-07-01 08:00', '2025-08-01 17:00');


INSERT INTO tasks (name, description, project_id, start_time, end_time)
VALUES ('Design', 'ich muss es dringend machen', 3, '2025-07-01 08:00','2025-08-01 17:00' );

INSERT INTO tasks (name, description, project_id, start_time, end_time, completed)
VALUES ('Design', 'ich muss es dringend machen', 35, '2025-07-01 08:00','2025-08-01 17:00', true );

INSERT INTO tasks (name, description, project_id, start_time, end_time, completed)
VALUES ('Design', 'ich muss es dringend machen', 35, '2025-07-01 08:00','2025-08-01 17:00', false );

ALTER TABLE projects
ADD COLUMN completed BOOLEAN DEFAULT FALSE;

INSERT INTO projects (name, description, start_time, end_time, completed)
VALUES ('Projekt 2', 'Time-Tracker Datenbank', '2025-07-01 08:00', '2025-08-01 17:00', true);


INSERT INTO projects (name, description, start_time, end_time, completed)
VALUES ('Projekt 1', 'Time-Tracker ', '2025-07-01 08:00', '2025-08-01 17:00', false);


INSERT INTO projects (name, description, start_time, end_time, completed)
VALUES ('Projekt 7', 'Time-Tracker ', '2025-07-01 08:00', '2025-08-01 17:00', false);


INSERT INTO tasks (name, description, start_time, end_time, completed)
VALUES ('Projekt 3', 'Time-Tracker ', '2025-07-31 08:00', '2025-07-31 17:00', false);
