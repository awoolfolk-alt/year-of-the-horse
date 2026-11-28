/*
  ALL CONTENT LIVES HERE.
  - Edit text without touching any other file.
  - Leave a value as null to show "To be added" on the page.
  - Photos: put them in /images named by year (2025.jpg, 2026.jpg, ...).
    If you use .png, change the "image" path for that year below.
*/

window.SITE = {
  name: "dreezy",
  // Which picture set the levels use: "toy" (3D toy scenes), "pixel" (8-bit scenes), or "photo" (your own photos in images/photos; years without one fall back to the 3D toy picture)
  imageStyle: "photo",
  cohort: "i.c.stars C60",
  closingFortune:
    "Your cup isn't empty. Even the Fire Horse stops to drink. Rest is not quitting.", // Your final fortune to yourself (2–4 lines)
  // Shown when the "Born in the Year of the Tiger" badge is clicked
  tiger: {
    myYear: "1998", // Born August 1998 (after Lunar New Year): Earth Tiger
    myTraits: ["Driven", "Generous", "Steady", "Stubborn", "Restless"],
    personal:
      "I'm driven: I took my learning into my own hands and earned my Google Cybersecurity Certificate while working full time. I'm generous: I want to spend my life giving my chips away and pouring into others. As an Earth Tiger, I'm steady; I keep showing up, even when the path is unclear. I'm also stubborn and restless. Restlessness pushed me off the sales floor and into new careers until I found the one that fit, and stubbornness kept me going in the field with half the training. My work isn't to fight those traits but to aim them: restless for growth, stubborn about my goals, and open about how I get there.",
    traits: ["Brave", "Confident", "Competitive", "Independent", "Protective", "Driven"],
    challenges: "Tigers are said to be impulsive, restless, and stubborn at times. Their strength needs direction.",
    horseLink:
      "In the Chinese zodiac, the Tiger, Horse, and Dog form a trine: three signs considered natural allies. A Tiger in a Horse year is running with its own kind.",
    years: [
      ["1974", "Wood Tiger"],
      ["1986", "Fire Tiger"],
      ["1998", "Earth Tiger"],
      ["2010", "Metal Tiger"],
      ["2022", "Water Tiger"]
    ],
    yearsNote: "The zodiac year starts at Lunar New Year, so a January or early-February birthday may fall under the previous sign.",
    lucky: "Traditionally lucky for Tigers: the colors blue, gray, and orange, and the numbers 1, 3, and 4."
  },
  corner: [
    "A woman who gave me my first laptop when I couldn't get one for myself, which let me earn my Google Cybersecurity certificate.",
    "My cycle mates, who made this journey informative, difficult, and thrilling all at once."
  ]
};

window.YEARS = [
  // ───────────── PART 1 · THE PAST ─────────────
  {
    year: 2025,
    section: "past",
    title: "The Year of the Open Road",
    image: null,
    fortune:
      "You will ride into unfamiliar country and learn that no one can speak for you the way you can. What it costs you in peace, your own voice will win back.",
    reflection:
      "2025 was adventurous. I started a new line of work for the first time, traveled to new places, and lived fully on my own. The hardest lesson was learning to advocate for myself when an opportunity or my well-being was on the line. Not doing that cost me my peace for a while, but I regained it by the end of the year. The work conditions weren't for me, but I wish I'd stayed longer to deepen my mechanical knowledge of machines.",
    dish: {
      photo: "images/photos/2025-dish.jpg",
      name: "Jerk salmon spinach wraps, jambalaya rice & lemon pepper shrimp",
      story:
        "Garnished with onions, tomatoes, cilantro and parsley, finished with a spicy sriracha ranch. I first made this meal while living with my mom and two sisters. In 2025, on my own and under a lot of stress in a new career, I made it often. It gave me a feeling of true independence and told me I deserved to be here."
    },
    qa: [
      ["What was this year about?", "Adventure: a new line of work, new places, and being out on my own for real."],
      ["What lessons did I learn?", "I need to advocate for myself when I see opportunities that pertain to me."],
      ["What did I earn?", "The confidence that even when something new is put in front of me, with little support, I can do what's necessary to understand something I once knew nothing about. I also earned real technical, hands-on mechanical skills."],
      ["What did I lose?", "My peace, for a time."],
      ["What did I gain?", "My peace back, true independence, and a sense of deserving to belong."],
      ["What would I change?", "I'd stay in that line of work longer to gain more experience and mechanical knowledge of machines."],
      ["What would stay the same?", "The courage to let things burn even when I didn't know how they would pan out. I did something for myself for the first time, and I couldn't be mad at the outcome."],
      ["What was my wish for the year?", "Freedom to be me, unapologetically, and to finally start living for myself."]
    ]
  },

  // ───────────── PART 2 · THE PRESENT ─────────────
  {
    year: 2026,
    section: "present",
    title: "The Year of the Open Hand",
    image: "images/photos/2026.jpg",
    fortune:
      "The habits that kept you alive will not be the ones that make you whole. Ask before you assume, and your circle will grow.",
    reflection:
      "I'm still learning how and when to communicate, and when to step in. I've always been consistent, but not always on time, so I've built habits to be more punctual. I've sacrificed time, sleep, and old habits for this chance at i.c.stars. The skill I most want to master is being a better partner. I come from a place where being selfish was how I survived, emotionally, situationally, and in mindset. Now I want to ask questions instead of letting my conditioning set the pattern I see.",
    dish: {
      photo: "images/photos/2026-dish.jpg",
      name: "Chili & one-pot chicken, rice and veggies",
      story:
        "Chili was cheap when I was going through hard times, and I've always loved it. My first memory of it is my grandmother making it. When I eat chili I feel home and tranquility."
    },
    qa: [
      ["What is this year about?", "Giving myself an opportunity at i.c.stars and challenging old habits to grow."],
      ["What lessons am I still learning?", "When to communicate effectively, and the timing of when to intervene."],
      ["What do I want to earn?", "A pathway to mastery in something that brings more gratification than what I do for myself: what I can do for others, and the balance between the two."],
      ["What can I afford to lose?", "Time, sleep, and old habits that aren't serving me."],
      ["What skills do I want to gain?", "Being a better partner, and asking questions rather than letting my conditioning set the pattern."],
      ["What will I change from last year?", "My consistency: building habits to be punctual, not just present."],
      ["What will I carry forward?", "As a Black man, I learned to hold on to every chip I was ever given. I'm carrying forward the decision to figure out how to give my chips away and put them in the hands of the next generation."],
      ["What is my wish for the year?", "To stay in the now: intentional and devoted to myself, so I can be in a position to do more for others. First, I have to do more for myself."]
    ]
  },

  // ───────────── PART 3 · NEAR FUTURE ─────────────
  {
    year: 2027,
    section: "near",
    title: "The Year of the Builder",
    image: "images/photos/2027.jpg",
    fortune:
      "You will finish what you started and begin building what only you can see: systems that run better because you once worked inside them.",
    reflection:
      "I've completed i.c.stars and I'm in a position to work as a full-stack developer. I'm building my own projects, many inspired by my past careers and the systems I saw that could run more efficiently. I'm helping upcoming i.c.stars interns who are interested in cybersecurity while I build out my study guide. In my corner, hopefully, is a partner to share the journey with."
  },
  {
    year: 2028,
    section: "near",
    title: "The Year of the Shield",
    image: "images/photos/2028.jpg",
    fortune:
      "You will stand guard over systems and still find time to turn your own story into something others can play, study, and learn from.",
    reflection:
      "I'm stepping into my first role as a SOC analyst or engineer, fully immersed in learning about applications. I hope to work on a project connected to Nike, using tech and AI to reach youth and change lives for the better. I'll be proud of passing my CompTIA certification, finishing a personal game about my life and development, and completing a study guide to give to i.c.stars interns going into security. In my corner: my wife, or at least my fiancée, and coworkers who have become a real support circle."
  },
  {
    year: 2029,
    section: "near",
    title: "The Year of the Mentor",
    image: "images/photos/2029.jpg",
    fortune:
      "The guidance you once needed, you will now give, and in teaching others you will discover what you truly know.",
    reflection:
      "In my second year as a SOC analyst or engineer, I'm mentoring and coaching new hires, especially those facing the kind of adversity I faced, helping them frame their perspective and relieve some of the stress. Mentoring sharpens my leadership and deepens my knowledge. I'm active in hackathons to network and learn new skills. My manager and mentor are in my corner, and I'm helping anyone looking for guidance or a structure of thinking."
  },

  // ───────────── PART 3 · LONG-RANGE VISION ─────────────
  {
    year: 2034,
    section: "long",
    title: "The Year of the Hearth",
    image: "images/photos/2034.jpg",
    fortune:
      "The house you build will have more doors than walls: rooms for paint, music, food, and questions. Your children will speak freely because you learned to listen.",
    reflection:
      "I'm a Security Engineer, building defenses, teaching others to build them with me, and giving lectures and seminars on how to better secure platforms. I still live in Chicago, in a house I own, with a basement, a living room, a dining room, a kitchen, four bedrooms, and two and a half baths. It's filled with memories I've collected with friends, family, and, I hope, my kids: painting, music, food, and activities that cultivate innovation, curiosity, and passion. I want to be open enough that my kids feel safe coming to me. They'll be heard and can voice their opinions, and we'll actually talk through approaches and big goals: why I believe in going about things a certain way, and researching the other ways things could work out. The first seeds of the Open Door are planted too, with its first members, leaders, and volunteers. My financial goal is to give my family a life where there are things in front of them to be curious about, so they want to experience more than what they see and go seek it out."
  },
  {
    year: 2039,
    section: "long",
    title: "The Year of the Groundbreaker",
    image: "images/photos/2039.jpg",
    fortune:
      "Where others see an empty building, you will see a blueprint. Lay the first bricks with the people who have been holding the neighborhood together all along.",
    reflection:
      "I'm a CISO, and I'm laying the foundation for the Open Door Center. I have a board of directors, and churches and sponsors are starting to fund the work of gathering resources. Programs are already running: wellness classes, and tech programs where kids and adults learn different technical skills. When I'm not working, I pour into my family and my community, building something for the community that gives people options for careers besides college. My goal is for the business to earn the credit to be recognized as a legitimate technology business. That gives me the freedom to be a resource to someone without giving away all of myself, because I've always believed everybody deserves a chance to get off the ground when they fall."
  },
  {
    year: 2044,
    section: "long",
    title: "The Year of the Open Door",
    image: "images/photos/2044.jpg",
    fortune:
      "The door you once knocked on, you now hold open. Go back to where you started and show them it leads somewhere.",
    reflection:
      "As a CISO, I lead a security team where everyone has the courage to speak up. The Open Door is now a recognized business. We invite interns to our location to teach a subject related to technology, self-development, or the project they're working on, and to share the struggles of being in a new environment and working with a team. I hope to go back to my old school, or whatever school now stands where it was, and offer a program for students interested in tech, whether they have little experience or a lot, so they can flourish once they choose their path. On the side, I'm an entrepreneur, building platforms, apps, and solutions that help people make their dreams come true. I find that work the old-fashioned way: flyers, word of mouth, and walking up to people in my community to talk and see if I can be of help.",
    tuesday:
      "6:30 a.m.: I start my day working on my financial portfolio, then spend time with my family. I put in a full day as a CISO, and by 3:30 I'm at the Open Door, connecting families with resources and helping with workshops. In between, I'm out in the neighborhood, posting flyers, catching up with people, and asking how I can help bring their ideas to life."
  },
  {
    year: 2049,
    section: "long",
    title: "The Year of the Open Sky",
    image: "images/photos/2049.jpg",
    fortune:
      "You spent decades building doors for other people. Now walk through a few yourself, with your wife beside you and nowhere you have to be.",
    reflection:
      "Freedom looks like traveling when I want, eating what I want, and going where I want, when I want, and being able to give that same freedom to the loved ones closest to me. My family has grown. My kids are passionate about the things they love, and they carry humility; they're just good people. I spend a lot of time with my wife. We travel and spend our lives as observers, experiencing more of what life has to offer."
  },
  {
    year: 2054,
    section: "long",
    title: "The Year of the Safe Haven",
    image: "images/photos/2054.jpg",
    fortune:
      "They will not remember the titles. They will remember that you talked to everyone, met them where they were, and built something that stayed.",
    reflection:
      "I want to be remembered as the man who talked to everybody, regardless of who they were, and met them where they were. A man who tried to make a change instead of just complaining about the system. He built his own, so we didn't have to rely on somebody else to save us. If they corner us, we make our own resources and provide jobs to the community to maintain something that is for us. I hope the business outlives me, so people in underdeveloped areas always have a safe haven to run to. To my 2025 self: what you're going through is what you're supposed to experience. The feeling you got when you finally did something for yourself is something you will one day give to others, along with the resources and support they need to reach their goals, even if it's not in tech. It's about developing people to believe in themselves in uncomfortable situations, and building the confidence to walk into the unsure."
  }
];
