import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file } from 'astro/loaders';

const travel = z.object({
  mode: z.enum(['walk', 'drive']),
  minutes: z.number().int().positive(),
  distanceKm: z.number().positive(),
});

// Restaurants and wineries are simple lists grouped by area.
const restaurants = defineCollection({
  loader: file('src/data/restaurants.yaml'),
  schema: z.object({
    name: z.string(),
    area: z.enum(['caprino', 'spiazzi']),
    mapUrl: z.url(),
    description: z.string(),
    outdoorSeating: z.boolean().default(false),
    travel,
    tags: z.array(z.string()).default([]),
    order: z.number().int().positive(),
  }),
});

const wineries = defineCollection({
  loader: file('src/data/wineries.yaml'),
  schema: z.object({
    name: z.string(),
    area: z.enum(['garda', 'valpolicella']),
    mapUrl: z.url(),
    description: z.string(),
    travel,
    bookingNote: z.string().optional(),
    websiteUrl: z.url().optional(),
    order: z.number().int().positive(),
  }),
});

// Activities are grouped into ordered categories, each with a list of items.
// An item can have more than one link (e.g. Windsurf).
const activities = defineCollection({
  loader: file('src/data/activities.yaml'),
  schema: z.object({
    order: z.number(),
    category: z.string(),
    items: z.array(
      z.object({
        name: z.string(),
        links: z.array(z.object({ label: z.string(), url: z.url() })),
        description: z.string().optional(),
        travel: travel.optional(),
      }),
    ),
  }),
});

export const collections = { restaurants, wineries, activities };
