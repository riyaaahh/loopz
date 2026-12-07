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
    "Eighteen looks so good on you, Kunju. Somewhere between ordinary school days and the unforgettable ones, we built something that became entirely ours—every laugh, break-time talk, and quiet moment that led us here.",
  metStoryLeft:
    "Just the two of us talking quietly in the middle of the classroom—turning an ordinary school day into something soft and unforgettable, with little flowers tucked right in the middle of it all.",
  metTapReveal:
    "Giving you flowers right there while we talked in class made my heart race—and seeing that smile on your face is still my favourite memory, Kunju ♥",
  metStoryRight:
    "Sitting by the desk, sharing whispers and smiles, and handing you flowers like the whole noisy classroom didn't even exist.",
  girlBio:
    "From sharing plates and sneaking smiles in our school uniforms to turning every ordinary break into our favorite memory. Whenever we’re together, even the simplest moments turn into the stories we never want to forget.",
  boyBio:
    "Calm and chaos in equal parts—always ready with bad jokes, silly laughs, and plans that sound ridiculous until they become our best days. Growing up side by side, we somehow became each other’s safest place.",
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
    "/photos/photo-11.jpeg",
    "/photos/photo-12.jpeg",
    "/photos/photo-13.jpeg",
    "/photos/photo-14.jpeg",
    "/photos/photo-15.jpeg",
    "/photos/photo-16.jpeg",
    "/photos/photo-17.jpeg",
    "/photos/photo-18.jpeg",
    "/photos/photo-19.jpeg",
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
  childhoodCaption: "a tiny kiss from mini me for my bday girl ♥",
  childhoodStory:
    "A tiny kiss from mini me for my birthday girl—long before we even knew what growing up together would look like, there was already a little version of us with pigtails, shy smiles, and that exact same warmth.",
  childhoodSecretNote:
    "Already stealing cheek kisses back then too… happy 18th, my birthday girl ♥",
  quiz: [
    { question: "Our favourite time to talk at school?", answer: "break", hint: "between classes" },
    { question: "The class where our story began?", answer: "9th", hint: "grade + th" },
    { question: "The sweet name I call you the most?", answer: "kunju", hint: "5 letters" },
  ],
  timeline: [
    { date: "9th Class", text: "The day you entered class. I had no idea." },
    { date: "Break Times", text: "Running over just to share a few minutes and a smile." },
    { date: "School Days", text: "Secret glances, bicycle rides, silly photos, perfect." },
    { date: "Turning 18", text: "Another chapter of you—brighter than ever, and still my favourite person." },
  ],
  letterParagraphs: [
    "Happiest Birthday to my Kunjeee, Nte Muthuppodyee, Nte Svarnakkatteee, and my forever favourite person!!😭🫀💗",
    "Ahhh, where should I even begin?🥹 Today is all about the girl who unknowingly became the most beautiful part of my life. The girl who makes my ordinary days special, my happiest moments even happier, and my heart feel something that words can never fully explain.🤍",
    "Sometimes I still wonder how a random girl who entered our 9th class became someone I can't imagine my future without!😭 From those little glances to our first conversations, from being strangers to becoming best friends, and from best friends to what we are today... every little step has a special place in my heart.🫂❤️",
    "If someone asks me what my favourite part of life is, I wouldn't think twice before saying YOU!🫵🏻 Because having you beside me is something I never want to take for granted. You aren't just someone I love; you're my happiness, my comfort, my favourite headache, and the person I want to share every little moment with.😚💕",
    "You know what? I don't think you realise how much happiness you bring into my life. Even your smallest actions mean the world to me. The way you look at me, the way you come running during breaks just to spend a few minutes with me, the way you hold my hands, and those little moments when you forget everything else and give me your attention... AHHH, HOW CAN SOMEONE BE THIS CUTE?!😭🫶🏻",
    "And those hugs!! Don't even get me started on them.🫂 Every hug from you feels like I'm exactly where I'm supposed to be. I wish I could pause those moments and stay there forever.🥹❤️‍🩹",
    "I know we aren't perfect. We have our silly arguments, unnecessary misunderstandings, and those moments when I probably test your patience more than I should.😁 But one thing I absolutely love about us is that we never give up on each other. Even when things get difficult, you somehow find a way to bring us back together. Thank you for choosing us, even on the days when I'm difficult to handle.😭💗",
    "And remember, no matter how many times we fight, you're still my favourite person to annoy, irritate, tease, and love endlessly!😌🤌🏻",
    "I wish I could explain how much I missed you during all those days we were apart. There were so many moments when I wished you were beside me, just to tell you something silly or simply hold your hand. Distance made me realise one thing: no matter where I go, a part of my heart will always be waiting to come back to you.🥹🫀",
    "And now, on your special day, I have just one little wish. May Allah fill your life with endless happiness, good health, success, peace, and everything your beautiful heart desires. May He protect your smile from every sadness and guide you towards all the beautiful things you deserve.🤲🏻🤍",
    "From now on, you're not a little kid anymore, you're a big kid now 😭💗\nBe mature in how you talk and behave 😉 Don't let anyone insult you, and you don't insult anyone 📉\nDon't blindly trust anyone, people are not always as they seem. Don't overthink, everyone is temporary 🙂🤌🏻\nThis time will pass, everyone will leave one day 🙂🫀 But I have told you this many times, now you're 18, so saying once again 😘🎀\nFrom 2nd class till now, you are my little baby 😌🎀\nBut I will be there 😭🫶🏻 Always look at me 😉✌🏻 I will always be with you, in all our memories 😌🤍\nFor everything, for every problem, I will always be with you, my loveee😭💗🫶🏻",
    "Ahhh, can you believe it's already been 5 YEARS of US?!😭🫀 Five beautiful years of loving each other, creating memories, sharing secrets, having silly conversations, stealing little moments together and making memories that I wish I could relive a thousand times!🥹 From our school days to all the little romantic moments we've shared, from those secret glances to holding hands, from those cute hugs to the times we couldn't stop smiling just by looking at each other... every single memory is precious to me.🤍 We've had moments when we laughed until we couldn't anymore, moments when we missed each other terribly, and moments when just being together was enough to make the whole day special. And honestly, if I could go back and live these five years again, I would still choose you in every single moment!😘💗",
    "But you know what makes these five years even more special? It's not just the happy moments; it's also everything we've faced together. We've had so many problems, misunderstandings, unnecessary fights and situations where things went completely wrong. Sometimes we didn't understand each other, sometimes our egos came in between, and sometimes I was the reason behind our problems too!😁 But no matter how complicated things became, you were always the one who tried to sort everything out. You never let our little misunderstandings become bigger than our love. You kept bringing us back together, even when things weren't easy. I honestly don't know how you manage to handle all my nonsense and still love me the same way!😭 Thank you for being patient with me, for understanding me, and most importantly, for never giving up on us. I hope we continue choosing each other even when life gets difficult. Because I don't want a perfect relationship; I just want YOU and a lifetime of figuring things out together.🫂❤️‍🩹",
    "And one more thing, my Kunjeee... Someday, I want us to look back at these school-day memories while sitting together in our own little home. I want to marry you, build a beautiful life with you, travel with you, fight over silly things with you, and eventually have our two little babbyy running around us.👨‍👩‍👧‍👦💌",
    "I want to be there for every version of you. The happy you, the sad you, the angry you, the confused you, and even the sleepy you who doesn't know what's happening around her!😭 I'll celebrate your achievements, support your dreams, hold your hand through difficult days, and remind you every single day how precious you are to me.❤️‍🩹",
    "And please remember one thing, my Podiyee, you'll never have to face anything alone as long as I'm here. I'll always be your biggest supporter, your personal entertainer, your permanent headache, and your one and only Loopzz!😌✊🏻🌝 I want to be the person you run to whenever you're happy, whenever you're sad, and whenever you simply need someone beside you. I promise to keep annoying you, making you laugh, pampering you and loving you in all the little ways I can.😭💗",
    "Lastly, I don't know what the future has planned for us, but I genuinely hope it has a lifetime of togetherness waiting for us. I don't just want to be a part of your birthdays; I want to be there for all the ordinary days in between them too. Because loving you isn't something I want to do just for special occasions. It's something I want to do every single day.🥹💗",
    "Happy Birthday once again, Nte Elaathipodyeeee!!😭🫂",
    "Keep smiling, keep being the little pagal you are, and never stop being my favourite girl. I LOVE YOU MORE THAN THESE WORDS COULD EVER EXPRESS!!🫀😘",
    "Forever your Dhiluhh, your Loopzz, and hopefully your hubby someday!!😌💍❤️",
  ],
  letterHighlight: "forever favourite person",
  letterSignOff: "LOVE YOU ALWAYS AND FOREVER",
  reasons: [
    {
      tag: "01 / HABIT",
      title: "Your laugh before the punchline",
      body: "The way you start smiling two seconds before you even finish telling a story.",
    },
    {
      tag: "02 / MEMORY",
      title: "Turning short breaks into magic",
      body: "Even five minutes between classes turns into our favourite catch-up of the whole day.",
    },
    {
      tag: "03 / ALWAYS",
      title: "My calm in the noise",
      body: "No matter how chaotic the day gets, talking to you resets the whole world.",
    },
  ],
  extraReels: [
    { src: "/videos/reel-1.mp4", title: "Sharing plates & smiles" },
    { src: "/videos/reel-2.mp4", title: "first ride with u" },
    { src: "/videos/reel-3.mp4", title: "Bicycle rides together" },
    { src: "/videos/reel-4.mp4", title: "love to make u smile" },
    { src: "/videos/reel-5.mp4", title: "Classroom window talks" },
    { src: "/videos/reel-6.mp4", title: "Goofy filter moments" },
  ],
  finalRevealMessage: "Happy 18th Birthday, Kunju ♥",
};
