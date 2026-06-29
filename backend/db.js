import sqlite3 from "sqlite3";
import path from "path";

const dbPath = path.resolve("./database.sqlite");

const db = new sqlite3.Database(dbPath);

// TABLAS
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS proyectos (
      id TEXT PRIMARY KEY,
      nombre TEXT,
      tipo TEXT,
      direccion TEXT,
      superficie REAL,
      estado TEXT,
      presupuesto REAL,
      fecha_inicio TEXT,
      rubros_seleccionados TEXT,
      avance_por_rubro TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS stock (
      id TEXT PRIMARY KEY,
      nombre TEXT,
      unidad TEXT,
      stock REAL,
      stock_min REAL,
      precio REAL
    )
  `);
});

export default db;
