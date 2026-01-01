import { defineCollection, z } from 'astro:content';

const vinyls = defineCollection({
  type: 'content',
  schema: z.object({
    complete_title: z.string(),
    artist: z.string(),
    title: z.string(),
    year: z.number(),
    original_year: z.union([z.number(), z.string()]).optional() ,
    country: z.string().optional(),
    format: z.string(),
    type: z.string().optional(),
    genre: z.string(),
    style: z.string().optional(),
    // Astro leerá tu lista de strings tal cual viene del MD
    tracklist: z.array(z.string()), 
    estado: z.string(),        // Ej: Mint (M)
    estado_portada: z.string(), // Ej: Mint (M)
    image: z.string(),         // URL de Discogs
    fecha_adquisicion: z.date(),
    tipo_adquisicion: z.string(),
    advertencias: z.string().nullable().optional(), // Puede venir vacio
  }),
});

export const collections = {
  'vinyls': vinyls,
};