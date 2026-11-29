/*
  PERSONALIZATION FILE
  Later, you should only need to edit this file to change names, photos,
  captions, messages, and audio.
*/
window.SURPRISE_CONFIG = {
  senderName: "Venkatesh",
  receiverName: "Madhu 👑",
  pageTitle: "A Little Surprise for You",

  welcomeEyebrow: "A little something for someone special",
  welcomeTitleLine1: "Ready for a",
  welcomeTitleLine2: "surprise?",
  welcomeMessage: "I made this just for you.",

  treeEyebrow: "A wish that keeps growing",
  treeTitle: "For someone who makes life bloom",
  treeQuote: "Some people make ordinary days feel magical.",

  rosesEyebrow: "A shower of wishes",
  rosesTitle: "Sending you a thousand roses",
  rosesQuote: "Each rose is a little reminder that you are special.",

  galleryEyebrow: "Little moments, big memories",
  galleryTitle: "Our favourite snapshots",
  gallerySubtitle: "A few little moments I never want to forget.",

  /*
    Put your image files inside assets/photos/.
    Then change only the filenames and captions below.
    Example: src: "assets/photos/our-first-photo.jpg"
  */
  photos: [
    { src: "assets/photos/10697.jpg", caption: "One of my favourite moments with you ♥", alt: "Together outside a beautiful temple", layout: "feature" },
    { src: "assets/photos/10702.jpg", caption: "Lovely moments, always", alt: "Together beside the ocean" },
    { src: "assets/photos/10713.jpg", caption: "Every little adventure becomes a memory", alt: "Together on a scenic nature trip" },
    { src: "assets/photos/10711.jpg", caption: "The little things mean the most", alt: "Holding hands" }
  ],
  galleryVideo: {
    src: "assets/photos/Video-49709.mp4",
    poster: "assets/photos/10697.jpg",
    caption: "A little memory in motion ♥"
  },

  letterEyebrow: "A few words from my heart",
  letterTitle: "A letter for you",
  letterGreeting: "Dear {receiver},",
  letterParagraphs: [
    "I hope this little surprise brings a smile to your face. Some people have a way of making life brighter simply by being themselves. You are one of those people.",
    "Thank you for the laughter, the memories, and all the little moments that mean more than words can say. I hope the days ahead bring you everything beautiful that you deserve."
  ],
  letterClosing: "With lots of love,",
  letterSignature: "{sender} ♥",

  envelopeEyebrow: "A message sealed with love",
  envelopeTitle: "Open your little note",

  doorEyebrow: "Behind this door is another surprise",
  doorTitle: "Shall we?",

  voiceEyebrow: "A voice note, just for you",
  voiceTitle: "Listen whenever you like",
  voiceLabel: "My little voice message",
  voiceFile: "assets/voice/voice-note.mp3",

  finalEyebrow: "Always remember",
  finalTitle: "You are loved.",
  finalMessage: "Here's to more laughter, more memories, and many more beautiful days.",

  footerText: "Made with ♡ · A surprise from the heart"
};
