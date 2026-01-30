import { config } from 'dotenv';
config();

import '@/ai/flows/generate-unlimited-trivia.ts';
import '@/ai/flows/suggest-games-based-on-mood.ts';
import '@/ai/flows/dynamically-create-question-packs.ts';
import '@/ai/flows/generate-meme-captions.ts';
import '@/ai/flows/chatbot-flow.ts';
import '@/ai/flows/moderate-caption.ts';
import '@/ai/flows/moderate-chat-message.ts';
