import { z } from "zod";

const schema = z.object({
  text: z.string()
    .trim()
    .nonempty("La búsqueda no puede estar vacía")
    .min(3, "Debe tener al menos 3 caracteres")
    .transform(v => v.toLowerCase())
});

export default schema;