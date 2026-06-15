import { z } from "zod";

const schema = z.object({
  slug:        z.string().trim().nonempty("El slug es requerido"),
  titulo:      z.string().trim().nonempty("El título es requerido"),
  artista:     z.string().trim().nonempty("El artista es requerido"),
  genero:      z.string().trim().nonempty("El género es requerido"),
  anio:        z.number().int().min(1900).max(new Date().getFullYear()),
  sello:       z.string().trim().nonempty("El sello es requerido"),
  pistas:      z.number().int().min(1),
  imagen:      z.string().optional(),
  resumen:     z.string().optional(),
  descripcion: z.string().optional()
});

export default schema;