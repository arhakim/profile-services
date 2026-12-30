import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Content is authored bilingually in a single entry per item: every
// user-facing string is an object with `en` and `id` variants.
const localized = z.object({ en: z.string(), id: z.string() });
const localizedList = z.object({
  en: z.array(z.string()),
  id: z.array(z.string()),
});
const localizedNumber = z.object({ en: z.number(), id: z.number() });

const pricingItem = z.object({
  label: localized,
  price: z.string(),
  note: localized.optional(),
});

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    order: z.number(),
    popular: z.boolean().default(false),
    featured: z.boolean().default(false),
    icon: z.enum(['Globe', 'Code2', 'Server', 'ShieldCheck', 'RefreshCw', 'Users']),
    name: localized,
    description: localized,
    duration: z.string(),
    price: z.string(),
    tagline: localized,
    longDescription: localized,
    includes: localizedList,
    suitable: localizedList,
    notSuitable: localizedList.optional(),
    deliverables: localizedList,
    process: z.array(
      z.object({
        step: z.string(),
        title: localized,
        description: localized,
      }),
    ),
    pricing: z.array(pricingItem),
    faqs: z.array(z.object({ q: localized, a: localized })),
  }),
});

const longTermServices = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/long-term-services' }),
  schema: z.object({
    order: z.number(),
    icon: z.enum(['Globe', 'Code2', 'Server', 'ShieldCheck', 'RefreshCw', 'Users']),
    name: localized,
    description: localized,
    details: localizedList,
    pricing: z.array(pricingItem),
  }),
});

const projectLink = z.object({
  label: localized,
  url: z.string(),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    order: z.number(),
    featured: z.boolean().default(false),
    category: z.enum(['Web Application', 'Website']),
    title: z.string(),
    role: localized,
    description: localized,
    challenge: localized.optional(),
    result: localized.optional(),
    gallery: z.array(z.string()).default([]),
    note: localized.optional(),
    links: z.array(projectLink).default([]),
    tech: z.array(z.string()).default([]),
    liveUrl: z.string().optional(),
    repoUrl: z.string().optional(),
    confidential: z.boolean().default(false),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/testimonials' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    role: localized,
    avatarInitials: z.string(),
    avatarUrl: z.string().optional(),
    rating: z.number().min(1).max(5),
    quote: localized,
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/education' }),
  schema: z.object({
    order: z.number(),
    degree: localized,
    institution: z.string(),
    location: z.string(),
    period: z.string(),
    description: localized,
    highlights: localizedList,
  }),
});

const experiences = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experiences' }),
  schema: z.object({
    order: z.number(),
    company: z.string(),
    role: localized,
    type: z.enum(['Full-time', 'Freelance', 'Contract', 'Part-time']),
    period: z.string(),
    duration: localized,
    location: z.string(),
    current: z.boolean().default(false),
    summary: localized,
    highlights: localizedList,
    tech: z.array(z.string()),
  }),
});

const globalFaqs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/global-faqs' }),
  schema: z.object({
    order: z.number(),
    question: localized,
    answer: localized,
  }),
});

// One entry per page slug (`home`, `about`, `services`, ...) holding SEO copy.
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: localized,
    description: localized,
    keywords: z.string(),
    ogImage: z.string().optional(),
    // Optional closing note rendered under a page's main content (e.g. the
    // Neuronworks footnote on the projects page).
    footnote: z
      .object({
        text: localized,
        tech: z.array(z.string()).default([]),
        link: z.string().optional(),
      })
      .optional(),
  }),
});

const site = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/site' }),
  schema: z.object({
    favicon: z.string().optional(),
    logo: z.string().optional(),
    googleTagId: z.string().optional(),
  }),
});

// Single entry holding the personal profile copy shown on the homepage.
const profile = defineCollection({
  loader: glob({ pattern: 'profile.md', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    role: localized,
    tagline: localized,
    sub: localized,
    bio: localizedList,
    statYears: localized,
    statYearsValue: z.number(),
    statProjects: localized,
    statProjectsValue: z.number(),
    statClients: localized,
    statClientsValue: z.number(),
    email: z.string(),
    phone: z.string(),
    location: z.string(),
    socials: z.object({
      github: z.string().optional(),
      gitlab: z.string().optional(),
      linkedin: z.string().optional()
    }),
    jobPortals: z.object({
      indeed: z.string().optional(),
      glassdoor: z.string().optional(),
      jobstreet: z.string().optional(),
      kalibrr: z.string().optional(),
      linkedin: z.string().optional(),
      sribulancer: z.string().optional(),
      projectscoid: z.string().optional(),
      upwork: z.string().optional(),
      fastwork: z.string().optional()
    }),
  }),
});

// Grouped tech stack shown on the about page and in the homepage marquee.
// Every item is an icon name pair (see `skills/tech-stacks.md`); `icon` and
// `iconColor` are Iconify names resolved in the browser.
// Skill groups are shown on the experience page (see `skills/skill-groups.md`).
const techStackItem = z.object({
  name: z.string(),
  icon: z.string(),
  iconColor: z.string(),
  color: z.string().optional(),
});

const skillGroup = z.object({
  title: localized,
  items: localizedList,
});

const skills = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/skills' }),
  schema: z.object({
    techStack: z
      .array(
        z.object({
          category: localized,
          items: z.array(techStackItem),
        }),
      )
      .default([]),
    skillGroups: z.array(skillGroup).default([]),
  }),
});

// Single entry holding the quote shown on the homepage.
const quote = defineCollection({
  loader: glob({ pattern: 'quote.md', base: './src/content/profile' }),
  schema: z.object({
    text: z.string(),
    name: z.string(),
  }),
});

export const collections = {
  services,
  'long-term-services': longTermServices,
  projects,
  testimonials,
  education,
  experiences,
  'global-faqs': globalFaqs,
  pages,
  profile,
  skills,
  site,
  quote,
};
