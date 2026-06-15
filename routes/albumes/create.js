import * as album from "../../data/albumes.js";
import schema from "./create.schema.js";

export const create = (req, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    const error = parsed.error.issues[0]?.message ?? "Datos inválidos";
    return res.status(400).json({ error });
  }
  const existing = album.getBySlug(parsed.data.slug);
  if (existing) return res.status(409).json({ error: "Ya existe un album con ese slug" });

  album.create(parsed.data);
  res.status(201)
    .header("Location", `/album/${parsed.data.slug}`)
    .json(parsed.data);
};