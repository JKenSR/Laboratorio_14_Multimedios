import * as album from "../../data/albumes.js";
import schema from "./update.schema.js";

export const update = (req, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    const error = parsed.error.issues[0]?.message ?? "Datos inválidos";
    return res.status(400).json({ error });
  }
  const changes = album.update(req.params.slug, parsed.data);
  if (changes === 0) return res.status(404).json({ error: "Album no encontrado" });
  res.json(album.getBySlug(req.params.slug));
};