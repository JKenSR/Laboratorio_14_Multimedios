import * as album from "../../data/albumes.js";
import schema from "./search.schema.js";

export const search = (req, res) => {
  const parsed = schema.safeParse(req.params);
  if (!parsed.success) {
    const error = parsed.error.issues[0]?.message ?? "Búsqueda inválida";
    return res.status(400).json({ error });
  }
  res.json(album.search(parsed.data.text));
};