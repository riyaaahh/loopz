export interface QuizItem {
  question: string;
  answer: string;
  hint?: string;
}

export interface TimelineItem {
  date: string;
  text: string;
}

export interface LoveNote {
  title: string;
  body: string;
  tag: string;
}

export interface LoveMagConfig {
  her: string;
  him: string;
  since: string;
  metDate: string;
  subtitleTag: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroIntro: string;
  metStoryLeft: string;
  metTapReveal: string;
  metStoryRight: string;
  girlBio: string;
  boyBio: string;
  coolCoupleCaption: string;
  /** 10 photo slots (put files in /public/photos/ or leave "" to upload interactively in browser) */
  photos: string[];
  /** 10 video slots (put files in /public/videos/ or leave "" to upload interactively in browser) */
  videos: string[];
  /** Optional dedicated throwback photo for "From then, 'Till now" */
  throwbackPhoto: string;
  /** Childhood couple photo & caption for the "Tiny Us" section */
  childhoodPhoto: string;
  childhoodCaption: string;
  childhoodStory: string;
  childhoodSecretNote: string;
  quiz: QuizItem[];
  timeline: TimelineItem[];
  /** Paragraphs for the "FROM ME TO YOU" handwritten letter section */
  letterParagraphs: string[];
  letterHighlight: string;
  letterSignOff: string;
  /** Extra editorial "Reasons & Little Things" cards */
  reasons: LoveNote[];
  /** Optional bonus longer reels rendered beneath the 10-clip Video Dump */
  extraReels: { src: string; title: string }[];
  finalRevealMessage: string;
}

export const LOVE_MAG_DATA: LoveMagConfig = {
  her: "Kunju",
  him: "Dilu",
  since: "2024-07-22",
  metDate: "JULY 2024",
  subtitleTag: "HAPPY 18TH BIRTHDAY · MADE WITH LOVE",
  heroTitleLine1: "Happy 18 Dear",
  heroTitleLine2: "",
  heroIntro:
    "Eighteen looks so good on you, Kunju. Somewhere between the ordinary days and the unforgettable ones, we built something that became entirely ours—every laugh, late-night talk, and quiet moment that led us here.",
  metStoryLeft:
    "A crossroad between everything you’ve already become and everything we’re still becoming together. Watching you grow, smile, and light up every room is my favorite thing in the world—quietly deliberate, endlessly warm, completely you.",
  metTapReveal:
    "You are the kind of person everyone dreams of finding. Sharp, warm, and endlessly kind. And today I get to say it out loud: happy 18th birthday, Kunju.",
  metStoryRight:
    "From those first quiet glances to laughing over nothing at all—every small moment with you turned into a memory I never want to forget.",
  girlBio:
    "The girl who turned ordinary days into the ones worth remembering. She came into my life with her own little world, her laugh, her habits, her stories, and before I knew it, everything felt different. She is still my favourite person to come home to.",
  boyBio:
    "The boy who turns almost anything into a story: calm and chaos in equal parts, always ready with a bad joke and a plan that sounds ridiculous until it becomes the best day. Somewhere along the way he became your safest place.",
  coolCoupleCaption:
    "Somewhere between the first conversations, spontaneous plans and all the ordinary days in between, we became a team. Different in all the right places, and always finding our way back to each other.",
  photos: [
    "/photos/photo-2.jpg",
    "/photos/photo-1.jpg",
    "/photos/photo-3.jpg",
    "/photos/photo-4.jpg",
    "/photos/photo-5.jpg",
    "/photos/photo-6.jpg",
    "/photos/photo-7.jpg",
    "/photos/photo-8.jpg",
    "/photos/photo-9.jpg",
    "/photos/photo-10.jpg",
  ],
  videos: [
    "/videos/video-1.mp4",
    "/videos/video-2.mp4",
    "/videos/video-3.mp4",
    "/videos/video-4.mp4",
    "/videos/video-5.mp4",
    "/videos/video-6.mp4",
    "/videos/video-7.mp4",
    "/videos/video-8.mp4",
    "/videos/video-9.mp4",
    "/videos/video-10.mp4",
  ],
  throwbackPhoto: "/photos/throwback.jpeg",
  childhoodPhoto: "/photos/childhood.png",
  childhoodCaption: "since way back when ♥",
  childhoodStory:
    "Long before we even knew what growing up together would look like, there was already a little version of us—pigtails, tiny smiles, and that exact same warmth.",
  childhoodSecretNote:
    "Already stealing a cheek kiss back then too… some things never change ♥",
  quiz: [
    { question: "Our default plan for the night?", answer: "movie", hint: "popcorn + couch" },
    { question: "City of our first trip?", answer: "goa", hint: "beaches" },
    { question: "The nickname I use way too much?", answer: "babe", hint: "4 letters" },
  ],
  timeline: [
    { date: "2024", text: "The day we met. I had no idea." },
    { date: "Our first date", text: "Nervous, hungry, and already smiling." },
    { date: "Our first trip", text: "Chaos, photos, perfect." },
    { date: "Turning 18", text: "Another chapter of you—brighter than ever, and still my favourite person." },
  ],
  letterParagraphs: [
    "I don’t think I tell you often enough how much I love the life we’re creating together. Not just the big moments in photographs, but the completely ordinary ones too: the conversations before we fall asleep, the stupid jokes, the quiet mornings.",
    "Being with you has made so many places feel like home. Happy 18th birthday, my love. There is still so much I want us to see and become together—I just know I want you there for all of it.",
  ],
  letterHighlight: "how much I love",
  letterSignOff: "LOVE YOU ALWAYS AND FOREVER",
  reasons: [
    {
      tag: "01 / HABIT",
      title: "Your laugh before the punchline",
      body: "The way you start smiling two seconds before you even finish telling a story.",
    },
    {
      tag: "02 / MEMORY",
      title: "Turning errands into dates",
      body: "Even a five-minute drive turns into our own little concert and catch-up session.",
    },
    {
      tag: "03 / ALWAYS",
      title: "My calm in the noise",
      body: "No matter how chaotic the day gets, talking to you resets the whole world.",
    },
  ],
  extraReels: [
    { src: "/videos/reel-1.mp4", title: "Sharing plates & smiles" },
    { src: "/videos/reel-2.mp4", title: "Golden hour closeness" },
    { src: "/videos/reel-3.mp4", title: "Bicycle rides together" },
    { src: "/videos/reel-4.mp4", title: "Qberry Café hangout" },
    { src: "/videos/reel-5.mp4", title: "Classroom window talks" },
    { src: "/videos/reel-6.mp4", title: "Goofy filter moments" },
  ],
  finalRevealMessage: "Happy 18th Birthday, Kunju ♥",
};
