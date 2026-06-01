import { defineCollection } from 'astro:content';
import { z } from 'astro:schema';
import { file } from 'astro/loaders';

// Restaurants and wineries are simple lists grouped by area.
const restaurants = defineCollection({
  loader: file('src/data/restaurants.yaml'),
  schema: z.object({
    name: z.string(),
    area: z.enum(['caprino', 'spiazzi']),
    mapUrl: z.string().url(),
    description: z.string(),
    outdoorSeating: z.boolean().default(false),
  }),
});

const wineries = defineCollection({
  loader: file('src/data/wineries.yaml'),
  schema: z.object({
    name: z.string(),
    area: z.enum(['garda', 'valpolicella']),
    mapUrl: z.string().url(),
  }),
});

// Activities are grouped into ordered categories, each with a hero image and a
// list of items. An item can have more than one link (e.g. Windsurf).
const activities = defineCollection({
  loader: file('src/data/activities.yaml'),
  schema: z.object({
    order: z.number(),
    category: z.string(),
    image: z.string(),
    items: z.array(
      z.object({
        name: z.string(),
        links: z.array(z.object({ label: z.string(), url: z.string().url() })),
      }),
    ),
  }),
});

export const collections = { restaurants, wineries, activities };
