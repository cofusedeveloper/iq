// src/content/config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
	loader: glob({ base: './src/content/products', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			videoId: z.string().optional(), // 👈 soporte para video
			status: z.enum(['Available', 'Soon']).optional(),
			category: z.enum(['All','Telegram', 'Instagram', 'WhatsApp', 'Trackers', 'Outreach', 'Other']).optional(),
			technologies: z.array(z.string()).optional(),
		}),
});

export const collections = { products };