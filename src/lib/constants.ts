import type { Game } from "@/lib/types";
import {
  BrainCircuit,
  Dices,
  Flame,
  Image as ImageIcon,
  Users,
  GlassWater,
  PlusSquare,
  Crown,
  Bot,
  Smile,
  Flag,
} from "lucide-react";

export const GAMES: Game[] = [
    {
    title: "Truth or Dare",
    description: "The classic party game. Answer truthfully or perform a dare.",
    href: "/games/truth-or-dare",
    icon: Dices,
    imageId: "truth-or-dare",
  },
  {
    title: "Never Have I Ever",
    description: "Discover secrets and funny stories from your friends.",
    href: "/games/never-have-i-ever",
    icon: GlassWater,
    imageId: "never-have-i-ever",
  },
  {
    title: "Would You Rather",
    description: "Make a tough choice between two difficult scenarios.",
    href: "/games/would-you-rather",
    icon: Users,
    imageId: "would-you-rather",
  },
  {
    title: "Hot Takes",
    description: "Debate controversial opinions and see who has the best argument.",
    href: "/games/hot-takes",
    icon: Flame,
    imageId: "hot-takes",
  },
  {
    title: "Emoji Game",
    description: "Guess the phrase from a sequence of emojis.",
    href: "/games/emoji-game",
    icon: Smile,
    imageId: "emoji-game",
  },
    {
    title: "Red Flag / Green Flag",
    description: "Judge scenarios in relationships and social life.",
    href: "/games/red-green-flag",
    icon: Flag,
    imageId: "red-green-flag",
  },
  {
    title: "AI Trivia",
    description: "Test your knowledge with unlimited, AI-generated questions.",
    href: "/games/trivia",
    icon: BrainCircuit,
    imageId: "ai-trivia",
  },
  {
    title: "Meme Game",
    description: "Create and vote on the funniest captions for popular memes.",
    href: "/games/meme-game",
    icon: ImageIcon,
    imageId: "meme-game",
  },
  {
    title: "Create Your Own",
    description: "Design your own game packs for trivia, prompts, and more.",
    href: "/games/create",
    icon: PlusSquare,
    imageId: "create-your-own",
  },
   {
    title: "Spicy Games",
    description: "Daring games for a bold crowd. 18+ only.",
    href: "/games/spicy",
    icon: Flame,
    imageId: "spicy-games",
  },
];

export const OTHER_LINKS = [
    {
    title: "AI Chatbot",
    description: "Let our AI guide you through the app.",
    href: "/chatbot",
    icon: Bot,
  },
    {
    title: "Upgrade to Premium",
    description: "Unlock all features and get unlimited access.",
    href: "/premium",
    icon: Crown,
  },
];

export const TRUTH_OR_DARE_PROMPTS = {
  truths: [
    "What's the most embarrassing thing you've ever done?",
    "What's a secret you've never told anyone?",
    "What's your biggest fear?",
    "Who is your secret crush?",
    "What's the biggest lie you've ever told?",
    "What's the most childish thing you still do?",
    "What's the weirdest dream you've ever had?",
    "If you could trade lives with anyone for a day, who would it be?",
  ],
  dares: [
    "Do your best impression of a celebrity.",
    "Sing the chorus of your favorite song out loud.",
    "Let someone else in the group send a text from your phone to anyone they want.",
    "Do 20 pushups.",
    "Talk in a funny accent for the next 3 rounds.",
    "Try to lick your elbow.",
    "Post an old, embarrassing photo of yourself on social media.",
    "Let the group give you a new hairstyle.",
  ],
};

export const SPICY_TRUTH_OR_DARE_PROMPTS = {
  truths: [
    "What's the naughtiest thing you've done in public?",
    "Who in this room would you most like to kiss?",
    "What's your biggest turn-on?",
    "Have you ever sent a dirty text to the wrong person?",
    "What's a secret fantasy you've never shared?",
    "What's the most adventurous place you've 'done it'?",
    "Describe the last dirty dream you had.",
    "Who was your worst kiss ever?",
  ],
  dares: [
    "Send a flirty text to the third person in your contacts.",
    "Give a lap dance to the person on your left for 30 seconds.",
    "Describe your ideal partner in intimate detail.",
    "Remove one item of clothing for the rest of the game.",
    "Show the most recent photo on your phone to everyone.",
    "Demonstrate your best 'come hither' look.",
    "Let someone whisper a secret in your ear, then say it out loud.",
    "Kiss the person you find most attractive in the room (on the cheek!).",
  ],
};


export const NEVER_HAVE_I_EVER_PROMPTS = [
    "eaten a whole pizza by myself.",
    "Googled my own name to see what comes up.",
    "pretended to be sick to get out of something.",
    "lied about my age.",
    "re-gifted a present.",
    "spied on my neighbors.",
    "cried during a Disney movie.",
    "stalked an ex on social media.",
    "pretended to laugh at a joke I didn't get.",
    "used my pet's name as a password.",
];

export const SPICY_NEVER_HAVE_I_EVER_PROMPTS = [
  "been skinny dipping.",
  "had a one-night stand.",
  "lied to a partner about my number of previous partners.",
  "used a fake ID.",
  "ghosted someone I was dating.",
  "been walked in on while doing the deed.",
  "dreamed about someone in this room.",
  "had a crush on a friend's partner.",
  "joined the 'mile high club'.",
  "sexted in public.",
];

export const WOULD_YOU_RATHER_PROMPTS = [
  { optionA: "be able to fly", optionB: "be able to turn invisible" },
  { optionA: "have unlimited money", optionB: "have unlimited time" },
  { optionA: "live in the past", optionB: "live in the future" },
  { optionA: "give up social media", optionB: "give up watching movies/TV" },
  { optionA: "be able to talk to animals", optionB: "be able to speak all human languages" },
  { optionA: "always be 10 minutes late", optionB: "always be 20 minutes early" },
  { optionA: "have a personal chef", optionB: "have a personal driver" },
  { optionA: "never have to do laundry again", optionB: "never have to wash dishes again" },
];

export const HOT_TAKES_PROMPTS: Record<string, string[]> = {
  relationships: [
    "It's okay to stay friends with an ex.",
    "The 'spark' is a myth; long-term compatibility is all that matters.",
    "You should have access to your partner's phone.",
  ],
  social: [
    "Canceling plans last-minute is always rude.",
    "It's okay to have a 'work spouse'.",
    "You should always split the bill evenly with friends.",
  ],
  career: [
    "Job hopping is better for your career than loyalty.",
    "A four-day work week would be less productive.",
    "'Follow your passion' is bad career advice.",
  ],
  education: [
    "A college degree is becoming worthless.",
    "Standardized tests are a fair measure of intelligence.",
    "History is the most important subject in school.",
  ],
  internet: [
    "Social media has done more harm than good.",
    "Cancel culture is a necessary tool for accountability.",
    "Anonymity online is a right, not a privilege.",
  ],
  lifestyle: [
    "Pineapple belongs on pizza.",
    "Star Wars is overrated.",
    "Cats are better pets than dogs.",
    "Cereal is a soup.",
    "A hot dog is a sandwich.",
  ]
};

export const EMOJI_PUZZLES = [
  { emojis: "🎬👨‍👩‍👧‍👦💥", answer: "The Incredibles" },
  { emojis: "👨‍🔬⚗️💨🧟‍♂️", answer: "Breaking Bad" },
  { emojis: "🍔👑", answer: "Burger King" },
  { emojis: "💻➡️☕", answer: "Java" },
  { emojis: "🤫🐑🐑", answer: "Silence of the Lambs" },
  { emojis: "👩‍❤️‍💋‍👨🚢🧊", answer: "Titanic" },
  { emojis: "🕷️👨🏻🕸️🏙️", answer: "Spider-Man" },
  { emojis: "🧙‍♂️⚡🏫", answer: "Harry Potter" },
  { emojis: "⭐⚔️", answer: "Star Wars" },
];

export const RED_GREEN_FLAG_SCENARIOS = [
    "They check your phone without asking.",
    "They remember small details you've told them.",
    "They are rude to the waiter.",
    "They encourage you to pursue your hobbies.",
    "They talk about their ex constantly.",
    "They make an effort with your friends and family.",
    "They cancel plans last minute, frequently.",
    "They expect you to pay for everything.",
    "They listen to you without interrupting.",
    "They are jealous when you hang out with friends.",
];
