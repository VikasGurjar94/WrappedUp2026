export interface StoryConfig {
  meta: {
    title: string;
    brandHandle: string; // e.g., "@yourpage"
  };
  theme: {
    accentPrimary: string; // warm rose / blush hex
    accentSecondary: string; // antique champagne gold hex
    backgroundBase: string; // deep velvet espresso-wine hex
    paperSurface: string; // cream letterpress paper hex
    paperInk: string; // deep espresso ink hex
  };
  lock: {
    enabled: boolean;
    passcode: string; // 4 digits
    prompt: string;
    hint: string;
  };
  couple: {
    partnerName: string;
    fromName: string;
    yearLabel: string; // e.g., "2026"
    nextYearLabel: string; // e.g., "2027"
    coverPhoto: string; // path in /public/assets
  };
  audio: {
    src: string; // path in /public/assets/song.mp3 or song.wav
    title: string;
    artist: string;
    caption: string;
  };
  timeStat: {
    label: string;
    value: number;
    unit: string;
    caption: string;
  };
  topLocation: {
    badge: string;
    name: string;
    subtext: string;
    photo?: string;
    stampText: string;
  };
  receipts: {
    header: string;
    items: { label: string; value: string }[];
    stampText: string;
    scribble: string;
    footerNote: string;
  };
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    revealText: string;
  };
  memories: {
    photo: string;
    date: string;
    caption: string;
  }[];
  loveNotes: {
    eyebrow: string;
    title: string;
    subtitle: string;
    reasons: string[];
    letterButtonLabel: string;
    letter: string;
  };
  finaleStats: { label: string; value: string }[];
}

export const storyConfig: StoryConfig = {
  meta: {
    title: "Our 2026, Wrapped",
    brandHandle: "@kahaani.in2026",
  },
  theme: {
    accentPrimary: "#D46A7E",
    accentSecondary: "#E3BC7A",
    backgroundBase: "#190F12",
    paperSurface: "#F8F1E7",
    paperInk: "#2A1918",
  },
  lock: {
    enabled: true,
    passcode: "2106",
    prompt: "Enter the date that changed my whole year",
    hint: "Hint: Our first real long talk (DDMM) — 2106",
  },
  couple: {
    partnerName: "Meera",
    fromName: "Kabir",
    yearLabel: "2026",
    nextYearLabel: "2027",
    coverPhoto: "/assets/demo-cover.jpg",
  },
  audio: {
    src: "/assets/song.wav",
    title: "Ranjha (Acoustic)",
    artist: "B Praak & Jasleen Royal",
    caption: "Every time this starts playing, my brain immediately pulls up your smile.",
  },
  timeStat: {
    label: "Every evening I looked forward to",
    value: 940,
    unit: "hours talking to you",
    caption: "From random college rants to quiet 2 AM calls where neither of us wanted to hang up first.",
  },
  topLocation: {
    badge: "36 visits this year",
    name: "Marine Drive / Tapri Corner",
    subtext: "Two cutting chais, a shared bun maska, and somehow solving every problem in the world.",
    photo: "/assets/top-location.jpg",
    stampText: "Reserved For Two",
  },
  receipts: {
    header: "2026 Official Bill — Kabir & Meera",
    items: [
      { label: "Times you said 'bas 5 minute'", value: "64" },
      { label: "Pani puri plates you took 'one bite' of", value: "29" },
      { label: "Voice notes over 3 minutes long", value: "42" },
      { label: "Random memes sent during work/class", value: "1,180" },
      { label: "Days you made 2026 feel lighter", value: "365" },
    ],
    stampText: "100% Approved",
    scribble: "still owe me one extra gulab jamun x",
    footerNote: "2026 EDITION — RENEWING FOR 2027",
  },
  quiz: {
    question: "Who actually took longer to get ready before going out in 2026?",
    options: ["Meera (obviously)", "Kabir (in denial)", "Both equally chaotic", "Depends on the outfit"],
    correctIndex: 0,
    revealText: "Zero hesitation on that answer — and worth every single minute of waiting.",
  },
  memories: [
    {
      photo: "/assets/memory-1.jpg",
      date: "Mar 14, 2026",
      caption: "sunlight on your face & unbothered laughing",
    },
    {
      photo: "/assets/memory-2.jpg",
      date: "Jul 22, 2026",
      caption: "getting caught in the drizzle with zero umbrella",
    },
    {
      photo: "/assets/memory-3.jpg",
      date: "Oct 11, 2026",
      caption: "late evening walk when time moved slow",
    },
    {
      photo: "/assets/memory-4.jpg",
      date: "Dec 20, 2026",
      caption: "closing out 2026 with my favorite human",
    },
  ],
  loveNotes: {
    eyebrow: "Small Things",
    title: "What I don't say enough",
    subtitle: "Tap each wax seal to read a small note",
    reasons: [
      "The way your eyes light up right before you tell me a story you've been holding in all day.",
      "How you check in on me even on days when you're tired yourself.",
      "The warmth in your voice when you say my name after a long, messy week.",
      "How being around you feels like taking a deep breath after holding it in all day.",
    ],
    letterButtonLabel: "Read my note for 2027",
    letter: `Hey Meera,

Looking back at 2026, the best part wasn't one big dramatic moment—it was all the small, ordinary days that felt special only because you were in them.

Thank you for your patience, your laughter, the random jokes, and for making space for me in your life the way you do.

Wishing you a 2027 full of peace, big wins, good food, and us still laughing at the exact same silly things.

With all my heart,
Kabir`,
  },
  finaleStats: [
    { label: "Call Hours", value: "940" },
    { label: "Our Spot", value: "Tapri Corner" },
    { label: "2026 Verdict", value: "Unforgettable" },
  ],
};
