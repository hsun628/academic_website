import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const teaching = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/teaching" }),
    schema: z.object({
        title: z.string(),
        institution: z.string().optional(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        external_url: z.string().url().optional(),
        course_overview: z.string().optional(),
        course_materials: z.string().optional(),
        course_info: z.object({
            ta: z.string(),
            email: z.string(),
            office_hours: z.string(),
            location: z.string(),
            email_prefix: z.string(),
        }).optional(),
        weeks: z.array(z.object({
            week: z.number(),
            title: z.string(),
            notion: z.string().url(),
            pdf: z.string(),
            code: z.string(),
            exercise: z.string(),
        })).optional(),
        problem_sets: z.array(z.object({
            label: z.string(),
            solution: z.string(),
            code: z.string(),
        })).optional(),
        announcements: z.array(z.object({
            date: z.string(),
            text: z.string(),
        })).optional(),
    }),
});

const bio = defineCollection({
    loader: glob({ pattern: "bio.md", base: "./src/content" }),
    schema: z.object({
        name: z.string(),
        avatar: z.string(),
        shortBio: z.string().optional(),
        institution: z.string().optional(),
    }),
});

const cv = defineCollection({
    loader: glob({ pattern: "cv.md", base: "./src/content" }),
    schema: z.object({
        name: z.string(),
        title: z.string(),
        experience: z.array(z.object({
            role: z.string(),
            institution: z.string(),
            period: z.string(),
            description: z.string(),
        })).optional(),
        education: z.array(z.object({
            degree: z.string(),
            institution: z.string(),
            period: z.string(),
            thesis: z.string().optional(),
            description: z.string().optional(),
        })).optional(),
    }),
});

export const collections = {
    'bio': bio,
    'cv': cv,
    'teaching': teaching,
};
