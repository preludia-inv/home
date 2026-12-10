CREATE TABLE events (
  id TEXT PRIMARY KEY CHECK (length(id) BETWEEN 1 AND 64),
  title TEXT NOT NULL CHECK (length(trim(title)) BETWEEN 1 AND 100),
  host_token_hash TEXT NOT NULL UNIQUE CHECK (
    length(host_token_hash) = 64 AND host_token_hash NOT GLOB '*[^0-9a-f]*'
  ),
  photo_uploads_open INTEGER NOT NULL DEFAULT 1 CHECK (photo_uploads_open IN (0, 1))
) STRICT;

CREATE TABLE families (
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 80),
  seats INTEGER NOT NULL CHECK (seats BETWEEN 1 AND 30),
  table_name TEXT CHECK (table_name IS NULL OR length(trim(table_name)) BETWEEN 1 AND 50),
  token_hash TEXT NOT NULL UNIQUE CHECK (
    length(token_hash) = 64 AND token_hash NOT GLOB '*[^0-9a-f]*'
  ),
  response INTEGER CHECK (response IS NULL OR response BETWEEN 0 AND seats),
  checked_in_at TEXT CHECK (checked_in_at IS NULL OR (response IS NOT NULL AND response > 0)),
  UNIQUE (event_id, id)
) STRICT;

CREATE TABLE photos (
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL,
  family_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  content_hash TEXT NOT NULL CHECK (
    length(content_hash) = 64 AND content_hash NOT GLOB '*[^0-9a-f]*'
  ),
  image BLOB NOT NULL,
  size_bytes INTEGER NOT NULL CHECK (
    size_bytes = length(image) AND size_bytes BETWEEN 1 AND 262144
  ),
  FOREIGN KEY (event_id, family_id) REFERENCES families(event_id, id) ON DELETE CASCADE,
  UNIQUE (event_id, family_id, content_hash)
) STRICT;

CREATE INDEX photos_event_status ON photos(event_id, status, created_at);
CREATE INDEX photos_event_size ON photos(event_id, size_bytes);

CREATE TABLE host_operations (
  event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  operation_key TEXT NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  PRIMARY KEY (event_id, operation_key)
) STRICT;

CREATE INDEX host_operations_expiration ON host_operations(event_id, created_at);

CREATE TRIGGER limit_events
BEFORE INSERT ON events
WHEN (SELECT count(*) FROM events) >= 10
BEGIN
  SELECT RAISE(ABORT, 'event_quota');
END;

CREATE TRIGGER limit_families
BEFORE INSERT ON families
WHEN (SELECT count(*) FROM families WHERE event_id = NEW.event_id) >= 200
BEGIN
  SELECT RAISE(ABORT, 'family_quota');
END;

CREATE TRIGGER lock_checked_in_families
BEFORE UPDATE ON families
WHEN OLD.checked_in_at IS NOT NULL AND (
  NEW.checked_in_at IS NOT OLD.checked_in_at
  OR NEW.response IS NOT OLD.response
  OR NEW.seats <> OLD.seats
)
BEGIN
  SELECT RAISE(ABORT, 'family_checked_in');
END;

CREATE TRIGGER limit_photos
BEFORE INSERT ON photos
BEGIN
  SELECT CASE
    WHEN (SELECT photo_uploads_open FROM events WHERE id = NEW.event_id) <> 1
      THEN RAISE(ABORT, 'photo_uploads_closed')
    WHEN (SELECT count(*) FROM photos WHERE event_id = NEW.event_id AND family_id = NEW.family_id) >= 12
      THEN RAISE(ABORT, 'family_photo_quota')
    WHEN (
      SELECT count(*) >= 160 OR coalesce(sum(size_bytes), 0) + NEW.size_bytes > 41943040
      FROM photos WHERE event_id = NEW.event_id
    ) THEN RAISE(ABORT, 'event_photo_quota')
  END;
END;

CREATE TRIGGER preserve_photo_quota
BEFORE UPDATE OF event_id, family_id, image, content_hash, size_bytes ON photos
BEGIN
  SELECT RAISE(ABORT, 'photo_content_locked');
END;

CREATE TRIGGER expire_host_operations
BEFORE INSERT ON host_operations
BEGIN
  DELETE FROM host_operations
  WHERE event_id = NEW.event_id AND created_at <= unixepoch() - 86400;
  SELECT CASE
    WHEN (SELECT count(*) FROM host_operations WHERE event_id = NEW.event_id) >= 2048
      THEN RAISE(ABORT, 'operation_quota')
  END;
END;
