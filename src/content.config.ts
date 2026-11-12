import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { iconNames } from './lib/icons';
import { logoNames } from './lib/logos';

const text = z.string().min(1);
const icon = z.enum(iconNames).optional();

// 회사별 이력서는 src/content/resume/<slug>.yml 을 추가하면 /resume/<slug>/ 로 생성된다.
const resume = defineCollection({
  loader: glob({ pattern: '*.yml', base: './src/content/resume' }),
  schema: z.object({
    name: text,
    role: text,
    email: text,
    phone: text,
    github: z.string().url(),
    githubLabel: text,
    description: text,
    introduce: z.array(text).min(1),
    projects: z
      .array(
        z.object({
          title: text,
          meta: text,
          icon,
          logo: z.enum(logoNames).optional(),
          items: z.array(z.object({ lines: z.array(text).min(1) })).min(1),
        }),
      )
      .min(1),
    career: z
      .array(
        z.object({
          title: text,
          points: z
            .array(z.object({ text: text, children: z.array(text).optional() }))
            .min(1),
        }),
      )
      .min(1),
    certificates: z.array(text).min(1),
    awards: z
      .array(z.object({ date: text, title: text, detail: z.string().optional() }))
      .min(1),
    stack: z.array(z.object({ label: text, icon, value: text })).min(1),
  }),
});

const paragraphs = z.array(text).min(1);

const portfolio = defineCollection({
  loader: glob({ pattern: '*.yml', base: './src/content/portfolio' }),
  schema: ({ image }) => z.object({
    title: text,
    order: z.number().int().positive(),
    icon,
    logo: z.enum(logoNames).optional(),
    role: text,
    // 대표 이미지. src는 yml 파일 기준 상대 경로, position은 3:2로 자를 때 남길 위치(CSS object-position).
    cover: z
      .object({
        src: image(),
        alt: text,
        caption: z.string().optional(),
        position: z.string().optional(),
        // false면 3:2로 자르지 않고 원본 비율 그대로 보여 준다(설명 그림처럼 잘리면 안 되는 이미지).
        crop: z.boolean().default(true),
      })
      .optional(),
    diagram: z.string().optional(),
    diagramCaption: z.string().optional(),
    sections: z.object({
      overview: paragraphs,
      stack: paragraphs,
      problem: paragraphs,
      decision: paragraphs,
      outcome: paragraphs,
      scope: paragraphs.optional(),
      retro: paragraphs.optional(),
    }),
  }),
});

export const collections = { resume, portfolio };
