-- Harbor OS, Grundschema (#1). Workspaces sind harte Mandanten.
-- Jede Tabelle mit workspace_id hängt über zusammengesetzte Schlüssel am Workspace,
-- damit ein Raum nie an eine Verbindung eines anderen Workspaces zeigen kann.

CREATE TYPE workspace_kind AS ENUM ('job', 'selbststaendig', 'privat');

CREATE TABLE workspace (
  id    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind  workspace_kind NOT NULL UNIQUE,
  name  text NOT NULL
);

CREATE TABLE github_connection (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspace(id),
  login        text NOT NULL,
  owner        text NOT NULL,
  kind         text NOT NULL CHECK (kind IN ('token', 'app')),
  token_ref    text NOT NULL,            -- Verweis auf verschlüsselten Speicher, nie der Token selbst
  UNIQUE (workspace_id, id)
);

CREATE TABLE room (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspace(id),
  name         text NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  slug         text NOT NULL,
  sort         integer NOT NULL DEFAULT 0,
  UNIQUE (workspace_id, slug),
  UNIQUE (workspace_id, id)
);

CREATE TABLE room_source (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id      uuid NOT NULL,
  room_id           uuid NOT NULL,
  connection_id     uuid NOT NULL,
  owner             text NOT NULL,
  repo              text,              -- NULL heißt: ganze Organisation
  pattern           text,              -- z. B. kunde-* bei ganzer Organisation
  path_filter       text,              -- Bereich im Monorepo, z. B. apps/shop
  parent_source_id  uuid,              -- Submodul-Beziehung
  FOREIGN KEY (workspace_id, room_id) REFERENCES room(workspace_id, id),
  FOREIGN KEY (workspace_id, connection_id) REFERENCES github_connection(workspace_id, id),
  FOREIGN KEY (workspace_id, parent_source_id) REFERENCES room_source(workspace_id, id),
  UNIQUE (workspace_id, id),
  -- Ein Repo gehört je Workspace höchstens einem Raum.
  UNIQUE (workspace_id, owner, repo)
);
