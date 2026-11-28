/**
 * =========================================================================
 * 💖 SITE CONTENT & CUSTOMIZATION CONFIGURATION 💖
 * =========================================================================
 * 
 * Edit this single file to customize everything on the website:
 * - Her name & birthday date
 * - Background music preferences
 * - Her photos & romantic captions (Place files in public/assets/images/)
 * - The 15 reasons why she is special
 * - Your personal love letter (open in the animated wax envelope)
 * - Your shared memory lane milestones
 * - The birthday cake wish message & final vow
 * =========================================================================
 */

export const siteConfig = {
  // -----------------------------------------------------------------------
  // 1. GENERAL & HERO INFORMATION
  // -----------------------------------------------------------------------
  herName: "Azra",
  nickname: "Boki",
  nicknames: ["Boki", "My Boki ❤️", "My Love", "My Soulmate", "My Safe Place", "My Everything", "The Prettiest Girl in the World"],
  birthdayDate: "November 29",
  
  hero: {
    badge: "A SPECIAL DAY FOR THE MOST SPECIAL PERSON",
    titlePrefix: "Happy Birthday,",
    titleHighlight: "My Favourite Person",
    subtitle: "Today, the world became more beautiful because you were born.",
    description: "Every second with you is my favourite memory, and every smile of yours lights up my entire world.",
    ctaButton: "Open Your Surprise ❤️",
    scrollHint: "Scroll down to explore your world"
  },

  // -----------------------------------------------------------------------
  // 2. BACKGROUND MUSIC
  // -----------------------------------------------------------------------
  audio: {
    // If you have an mp3 file, put it into `public/assets/audio/romantic.mp3` and set url: '/assets/audio/romantic.mp3'
    // If url is null or fails, the built-in romantic Web Audio piano ambient generator plays automatically!
    url: null, 
    trackTitle: "Romantic Piano Melody (Built-in Audio)",
    artist: "Made with Love for You"
  },

  // -----------------------------------------------------------------------
  // 3. PHOTO GALLERY
  // -----------------------------------------------------------------------
  // Featuring all 13 of her photographs with romantic polaroid framing
  gallery: [
    {
      id: 1,
      image: "/assets/images/photo1.jpg",
      caption: "The smile that completely melts away every bit of worry in my day.",
      date: "Sweet Memories",
      tag: "Pure Joy",
      rotation: -3
    },
    {
      id: 2,
      image: "/assets/images/photo2.jpg",
      caption: "In a room full of art, my eyes will always search for you.",
      date: "Golden Glow",
      tag: "My Muse",
      rotation: 2
    },
    {
      id: 3,
      image: "/assets/images/photo3.jpg",
      caption: "Effortlessly elegant, breathtakingly gentle, and endlessly kind.",
      date: "Radiance",
      tag: "Angel Eyes",
      rotation: -2
    },
    {
      id: 4,
      image: "/assets/images/photo4.jpg",
      caption: "Looking at you and wondering what good deeds I did to deserve you.",
      date: "Pure Magic",
      tag: "Precious",
      rotation: 4
    },
    {
      id: 5,
      image: "/assets/images/photo5.jpg",
      caption: "Your laughter is my absolute favourite melody in the entire universe.",
      date: "Joyful Days",
      tag: "Favourite Sound",
      rotation: -3
    },
    {
      id: 6,
      image: "/assets/images/photo6.jpg",
      caption: "No matter where life takes us, holding your hand is all I ever need.",
      date: "Timeless",
      tag: "Forever",
      rotation: 2
    },
    {
      id: 7,
      image: "/assets/images/photo7.jpg",
      caption: "The sparkle in your eyes that always lights up my heart.",
      date: "Candid Charm",
      tag: "Heartthrob",
      rotation: -4
    },
    {
      id: 8,
      image: "/assets/images/photo8.jpg",
      caption: "Every single day feels brighter with you by my side.",
      date: "Gentle Moments",
      tag: "My World",
      rotation: 3
    },
    {
      id: 9,
      image: "/assets/images/photo9.jpg",
      caption: "A smile so warm it turns any ordinary moment into something beautiful.",
      date: "Sweet Days",
      tag: "Sunlight",
      rotation: -2
    },
    {
      id: 10,
      image: "/assets/images/photo10.jpg",
      caption: "Falling more in love with you with every single glance.",
      date: "Treasured",
      tag: "Breathtaking",
      rotation: 3
    },
    {
      id: 11,
      image: "/assets/images/photo11.jpg",
      caption: "The person whose happiness I will always cherish and protect.",
      date: "My Love",
      tag: "Endless Devotion",
      rotation: -3
    },
    {
      id: 12,
      image: "/assets/images/photo12.jpg",
      caption: "Everything feels softer, kinder, and happier when I am with you.",
      date: "Serenity",
      tag: "Safe Place",
      rotation: 2
    },
    {
      id: 13,
      image: "/assets/images/photo13.jpg",
      caption: "Happy Birthday to the most gorgeous and special girl in the universe.",
      date: "Birthday Star",
      tag: "The One ❤️",
      rotation: -1
    }
  ],

  // -----------------------------------------------------------------------
  // 4. 15 REASONS WHY YOU ARE SPECIAL
  // -----------------------------------------------------------------------
  reasonsWhySpecial: [
    {
      id: 1,
      title: "Your Unmatched Kindness",
      description: "You have a heart so gentle and generous that it radiates warmth to everyone lucky enough to be around you.",
      icon: "Heart"
    },
    {
      id: 2,
      title: "The Magic in Your Smile",
      description: "No matter how dark or exhausting the world feels, one glance at your smile instantly makes everything right again.",
      icon: "Smile"
    },
    {
      id: 3,
      title: "How You Listen to Me",
      description: "You never just hear words; you understand my thoughts, my silences, and the feelings I can't always put into words.",
      icon: "Sparkles"
    },
    {
      id: 4,
      title: "Your Adorable Laugh",
      description: "That genuine, uncontrolled giggle when something truly amuses you is hands down my favourite sound on Earth.",
      icon: "Music"
    },
    {
      id: 5,
      title: "Your Inner & Outer Beauty",
      description: "You are breathtakingly gorgeous on the outside, but your pure, luminous soul makes you truly irresistible.",
      icon: "Crown"
    },
    {
      id: 6,
      title: "My Safest Haven",
      description: "In a chaotic world of rush and noise, being wrapped in your arms is the only place that feels like absolute peace.",
      icon: "Home"
    },
    {
      id: 7,
      title: "The Way Your Eyes Speak",
      description: "When you look at me across a crowded room, I see an entire lifetime of warmth, secret jokes, and silent devotion.",
      icon: "Eye"
    },
    {
      id: 8,
      title: "How Fiercely You Care",
      description: "The passion and tenderness you pour into the people and dreams you love inspires me to be a better person every day.",
      icon: "Flame"
    },
    {
      id: 9,
      title: "The Silly Moments We Share",
      description: "From our weird late-night jokes to dancing badly in the kitchen, loving you is as fun as it is romantic.",
      icon: "Coffee"
    },
    {
      id: 10,
      title: "Your Strength & Grace",
      description: "Even when life gets tough, you navigate challenges with a quiet dignity, courage, and elegance that leaves me in awe.",
      icon: "Shield"
    },
    {
      id: 11,
      title: "You Remember the Little Things",
      description: "The way you notice my favourite songs, the smallest habits, and how I take my drink reminds me how deeply I am loved.",
      icon: "Bookmark"
    },
    {
      id: 12,
      title: "How You Support My Dreams",
      description: "You believe in me even when I doubt myself. Having you as my biggest cheerleader gives me wings to conquer anything.",
      icon: "Sun"
    },
    {
      id: 13,
      title: "Holding Your Hand",
      description: "The way your fingers fit so seamlessly between mine feels like a promise that we were always meant to walk side-by-side.",
      icon: "HandHeart"
    },
    {
      id: 14,
      title: "Your Warm, Cozy Hugs",
      description: "Every time you wrap your arms around me, the whole universe disappears and only pure comfort remains.",
      icon: "Feather"
    },
    {
      id: 15,
      title: "Simply Being You",
      description: "There is nobody else like you in this entire universe, and loving you is the easiest, sweetest thing I will ever do.",
      icon: "Star"
    }
  ],

  // -----------------------------------------------------------------------
  // 5. MY LETTER TO YOU (Enclosed in the Wax Envelope)
  // -----------------------------------------------------------------------
  letter: {
    waxSealInitials: "Forever & Always",
    date: "On your special birthday",
    salutation: "My Dearest Azra (My Boki),",
    paragraphs: [
      "As I sit down to write this, words feel too small to capture how much you truly mean to me. If I could hand you one superpower today, it would be the ability to see yourself through my eyes—because only then would you understand how utterly breathtaking, bright, and irreplaceable you are.",
      "You came into my life like a soft morning light, quietly turning ordinary moments into poetry. From our quiet late-night conversations to the silly laughter we share over nothing, you have given my world a warmth that I never knew was missing.",
      "Thank you for being my constant comfort, my greatest joy, and the person whose happiness I will always protect. Thank you for your kindness, your sweet patience, and the boundless love you give so freely.",
      "On this birthday, my wish for you is boundless joy, dreams that bloom effortlessly into reality, peace in your heart, and the unwavering knowledge that you will never have to face a single storm alone.",
      "Today, we celebrate the most wonderful gift the world has ever given: YOU."
    ],
    closing: "With all my heart, forever and always,",
    signature: "Yours, always ❤️"
  },

  // -----------------------------------------------------------------------
  // 6. OUR MEMORY LANE (Vertical Timeline)
  // -----------------------------------------------------------------------
  timeline: [
    {
      id: 1,
      date: "Chapter One",
      title: "The Day You Entered My Life",
      description: "The moment our paths crossed, my story shifted in the sweetest way possible. What felt like an ordinary day became the beginning of my happiest chapter.",
      image: "/assets/images/photo1.jpg",
      memoryNote: "Where it all began ✨"
    },
    {
      id: 2,
      date: "Chapter Two",
      title: "Our Very First Conversation",
      description: "Hours felt like minutes as we talked about everything and nothing. I remember walking away that night with butterflies and a silly, unshakeable grin.",
      image: "/assets/images/photo4.jpg",
      memoryNote: "Butterflies & late night chats"
    },
    {
      id: 3,
      date: "Chapter Three",
      title: "The First Time We Laughed Until We Cried",
      description: "That moment when you let your guard down and laughed so hard your eyes watered. That was the exact second I knew I was in serious trouble of falling completely in love.",
      image: "/assets/images/photo7.jpg",
      memoryNote: "Unfiltered joy and pure laughs"
    },
    {
      id: 4,
      date: "Chapter Four",
      title: "Quiet Evenings & Shared Dreams",
      description: "Sitting quietly next to you, realizing that home isn't a building or a place on a map—home is wherever your hand is in mine.",
      image: "/assets/images/photo10.jpg",
      memoryNote: "My absolute safe space"
    },
    {
      id: 5,
      date: "Today & All Our Tomorrows",
      title: "Celebrating Another Beautiful Year of You",
      description: "Standing here today celebrating your birthday, grateful for every single second behind us, and more excited than ever for all the adventures yet to come.",
      image: "/assets/images/photo13.jpg",
      memoryNote: "Happy Birthday my love! 🎂🎉"
    }
  ],

  // -----------------------------------------------------------------------
  // 7. BIRTHDAY CAKE SURPRISE
  // -----------------------------------------------------------------------
  cake: {
    instruction: "Close your eyes, make the deepest wish in your heart, and blow out the candles...",
    buttonText: "Make a Wish & Blow Candles 🎂✨",
    extinguishedMessage: "May every single wish you made today blossom into reality! Happy Birthday my sweet love! ❤️",
    wishesTagline: "The candles may be out, but you will always be the brightest light in my life."
  },

  // -----------------------------------------------------------------------
  // 8. FINAL SURPRISE & LOVE VOW
  // -----------------------------------------------------------------------
  finalSurprise: {
    quote: "Even if I could choose a thousand times, I would still wish for your happiness every single time. Never forget how special you are. Happy Birthday, Beautiful. ❤️",
    interactiveButton: "Send a Virtual Hug & Kisses 💋",
    hugSentMessage: "A million warm hugs and sweet kisses sent straight to your heart! ❤️",
    replayButton: "Back to Beginning 🌸"
  }
};
