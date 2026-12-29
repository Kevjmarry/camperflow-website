import type {MetadataRoute} from 'next';
import {SITE_URL} from '@/lib/seo';

// Crawlers that collect pages to train AI models. Blocking them doesn't affect search.
// Kevin's decision (2026-12-29): block training only. AI search and answer bots
// (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot,
// Perplexity-User, DuckAssistBot, MistralAI-User, YouBot) stay allowed, so CamperFlow
// can be read and linked in AI answers. The app (app.camperflow.io) blocks both kinds.
const AI_TRAINING_BOTS = [
  'GPTBot',
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  'Google-Extended',
  'GoogleOther',
  'Applebot-Extended',
  'CCBot',
  'Bytespider',
  'Amazonbot',
  'meta-externalagent',
  'FacebookBot',
  'cohere-ai',
  'cohere-training-data-crawler',
  'Diffbot',
  'ImagesiftBot',
  'Omgilibot',
  'Timpibot',
  'PanguBot',
  'AI2Bot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {userAgent: '*', allow: '/', disallow: '/api/'},
      {userAgent: AI_TRAINING_BOTS, disallow: '/'},
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
