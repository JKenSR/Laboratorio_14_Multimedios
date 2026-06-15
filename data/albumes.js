import { DatabaseSync } from "node:sqlite";
import { cwd } from "node:process";
import { readFileSync } from "node:fs";
import data from "../albumes.json" with { type: "json" };

const db = new DatabaseSync(`${cwd()}/data/albumes.db`);

// Crear tabla
const createSQL = readFileSync(`${cwd()}/data/CREATE.sql`, { encoding: "utf-8" });
db.exec(createSQL);

// Poblar con datos iniciales si la tabla está vacía
const { total } = db.prepare("SELECT COUNT(*) as total FROM albumes").get();
if (total === 0) {
  const insert = db.prepare(`
    INSERT INTO albumes (slug, titulo, artista, genero, anio, sello, pistas, imagen, resumen, descripcion)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const album of data) {
    insert.run(album.slug, album.titulo, album.artista, album.genero,
      album.anio, album.sello, album.pistas, album.imagen ?? null,
      album.resumen ?? null, album.descripcion ?? null);
  }
}

export const getAll = () =>
  db.prepare("SELECT slug FROM albumes").all();

export const getBySlug = (slug) =>
  db.prepare("SELECT * FROM albumes WHERE slug = ?").get(slug);

export const getByGenero = (genero) =>
  db.prepare("SELECT slug FROM albumes WHERE LOWER(genero) = LOWER(?)").all(genero);

export const search = (text) => {
  const like = `%${text}%`;
  return db.prepare(
    "SELECT * FROM albumes WHERE titulo LIKE ? OR artista LIKE ? OR resumen LIKE ? OR descripcion LIKE ?"
  ).all(like, like, like, like);
};

export const create = (album) =>
  db.prepare(`
    INSERT INTO albumes (slug, titulo, artista, genero, anio, sello, pistas, imagen, resumen, descripcion)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(album.slug, album.titulo, album.artista, album.genero,
      album.anio, album.sello, album.pistas, album.imagen ?? null,
      album.resumen ?? null, album.descripcion ?? null);

export const update = (slug, album) =>
  db.prepare(`
    UPDATE albumes SET titulo=?, artista=?, genero=?, anio=?, sello=?,
      pistas=?, imagen=?, resumen=?, descripcion=? WHERE slug=?
  `).run(album.titulo, album.artista, album.genero, album.anio, album.sello,
      album.pistas, album.imagen ?? null, album.resumen ?? null,
      album.descripcion ?? null, slug).changes;

export const remove = (slug) =>
  db.prepare("DELETE FROM albumes WHERE slug = ?").run(slug).changes;