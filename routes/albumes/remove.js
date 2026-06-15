import * as album from "../../data/albumes.js";

export const remove = (req, res) => {
  const changes = album.remove(req.params.slug);
  if (changes === 0) return res.status(404).json({ error: "Album no encontrado" });
  res.status(204).send();
};