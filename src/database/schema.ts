import { db } from "./conexao";

export function criarTabela() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      requester TEXT NOT NULL,
      priority TEXT NOT NULL CHECK(PRIORITY IN ('low', 'medium', 'high')),
      status TEXT NOT NULL DEFAULT 'open' 
        CHECK(STATUS IN ('open', 'in_progress', 'completed')),
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    )
  `);
}