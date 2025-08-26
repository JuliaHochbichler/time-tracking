CREATE TABLE project (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL
);

CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    project_id INTEGER references projects (id),
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL
);

ALTER TABLE projects
  ALTER COLUMN completed SET DEFAULT false,
  ALTER COLUMN completed SET NOT NULL;
