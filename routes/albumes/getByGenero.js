import * as album from "../../data/albumes.js";

export const getByGenero = (req, res) => {
  res.json(album.getByGenero(req.params.genero));
};