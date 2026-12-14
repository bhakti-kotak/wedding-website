/* ==========================================================================
   KARAN & MEERA — WEDDING CONTENT
   --------------------------------------------------------------------------
   EVERYTHING you will want to edit lives in this one file: names, story,
   events, dates, venues, photos, and invitation wording.

   HOW TO EDIT
   • Text:        change the words between the quotes.
   • Photos:      drop the file into the folder shown in `file`, then set
                  `src` to that same path. Empty `src` = elegant placeholder.
   • Confirmed:   dates, times and venues are confirmed (from the family's
                  invitation), so "Add to calendar" is shown. Set
                  `confirmed: false` on an event to mark it "to be confirmed".
   • Hide a block: set `visible: false`.

   ========================================================================== */
window.WEDDING = {
  /* ---------------------------------------------------------------- Site */
  site: {
    title: 'Karan & Meera — A Wedding',
    description:
      'With Shreenathji’s divine krupa, two families come together to celebrate Karan & Meera. Celebrations, invitation, gallery and venues.',
    url: '', // e.g. 'https://karan-meera.vercel.app' — used for sharing
    hashtag: '', // e.g. '#KaranWedsMeera' — leave empty to hide
  },

  couple: {
    groom: {
      name: 'Karan',
      role: 'Chartered Accountant',
      place: 'Dubai',
      about: 'Karan builds his days around numbers and sound judgement — a Chartered Accountant working in Dubai. Wherever work takes him, home is his mom and dad, and the values they gave him.',
      photo: { src: '', file: 'assets/images/story/karan-family.jpg', alt: 'Karan with his mom and dad', ratio: '4/3' },
      photoCaption: 'Karan, with Mom & Dad',
    },
    bride: {
      name: 'Meera',
      role: 'Physiotherapist',
      place: '', // add her city if you'd like it shown
      about: 'Meera brings patience and quiet strength to her work as a Physiotherapist, helping people get back on their feet. Her heart is with her family — her mom, her dad and her siblings, little brother Dhyey among them.',
      photo: { src: '', file: 'assets/images/story/meera-family.jpg', alt: 'Meera with her mom, dad and siblings', ratio: '4/3' },
      photoCaption: 'Meera, with Mom, Dad & her siblings',
    },
  },

  /* ----------------------------------------------------------- Childhood
     Little Karan & little Meera. Add up to 3 photos each: put the file in
     assets/images/childhood/ and set `src` to the same path. `caption` is
     optional (e.g. 'Age 4, Diwali').
     ------------------------------------------------------------------- */
  childhood: {
    visible: true,
    eyebrow: 'Before it all began',
    title: ['Once upon', 'a little while ago.'],
    intro: 'Long before the introductions and the blessings, there were two little ones growing up in two different homes — never guessing their stories would one day become one.',
    groom: {
      label: 'Little Karan',
      photos: [
        { src: '', file: 'assets/images/childhood/karan-01.jpg', alt: 'Karan as a child', caption: '' },
        { src: '', file: 'assets/images/childhood/karan-02.jpg', alt: 'Karan as a child', caption: '' },
        { src: '', file: 'assets/images/childhood/karan-03.jpg', alt: 'Karan as a child', caption: '' },
      ],
    },
    bride: {
      label: 'Little Meera',
      photos: [
        { src: '', file: 'assets/images/childhood/meera-01.jpg', alt: 'Meera as a child', caption: '' },
        { src: '', file: 'assets/images/childhood/meera-02.jpg', alt: 'Meera as a child', caption: '' },
        { src: '', file: 'assets/images/childhood/meera-03.jpg', alt: 'Meera as a child', caption: '' },
      ],
    },
    closing: 'And then, one day, the families said hello.',
  },

  /* ------------------------------------------------------------ Blessing */
  blessing: {
    greetingDevanagari: 'जय श्री कृष्ण',
    greetingLatin: 'Jai Shree Krishna',
    line: 'With Shreenathji’s divine krupa, two families come together to celebrate a lifetime of love.',
    closing: 'May Shreenathji’s grace walk with them, always.',
    /* Optional: a Shreenathji image for the opening niche & invitation.
       Leave empty to use the lotus & peacock-feather niche artwork. */
    shreenathjiImage: { src: '', file: 'assets/images/shreenathji/shreenathji.png', alt: 'Shreenathji' },
  },

  /* --------------------------------------------------------------- Hero */
  hero: {
    eyebrow: 'Together with their families',
    invite: 'invite you to celebrate their wedding',
    dateLabel: '29 January 2026',
    weddingDateConfirmed: true,
    cta: 'Explore the celebrations',
  },

  /* -------------------------------------------------------------- Story */
  story: {
    eyebrow: 'Their story',
    title: ['Two worlds,', 'one beautiful beginning.'],
    intro:
      'Some stories begin by chance. Theirs began with family — with a gentle introduction, a lot of blessings, and the quiet hope that two good people might find a home in each other.',
    // Placeholder copy — written to be warm but non-specific. Make it theirs.
    chapters: [
      {
        title: 'Two different routines',
        text:
          'In Dubai, Karan’s days run on precision — balance sheets, deadlines and a city that never quite slows down. In Meera’s world, the work is gentler but just as exacting: helping people move, heal and feel strong again. Two lives, each with its own rhythm.',
        image: { src: '', file: 'assets/images/story/chapter-1.jpg', alt: 'Story photograph', ratio: '3/4' },
      },
      {
        title: 'One introduction',
        text:
          'Then came an introduction, the way so many beautiful stories in our families begin. A first conversation, then another — and somewhere between the two, a feeling that this was easy, that this was right.',
        image: { src: '', file: 'assets/images/story/chapter-2.jpg', alt: 'Story photograph', ratio: '4/5' },
      },
      {
        title: 'Two families, one table',
        text:
          'Along the way, two families found something familiar in each other — the same warmth, the same laughter over chai, the same trust in Shreenathji’s grace.',
        image: { src: '', file: 'assets/images/story/chapter-3.jpg', alt: 'Story photograph', ratio: '1/1' },
      },
      {
        title: 'The beginning of forever',
        text:
          'What began as an introduction has become a promise. A Chartered Accountant who keeps everything in balance, and a Physiotherapist who knows how to help others stand tall — ready to do both, together.',
        image: { src: '', file: 'assets/images/story/chapter-4.jpg', alt: 'Story photograph', ratio: '4/5' },
      },
    ],
    pullQuote: 'A little bit of fate, a lot of family, and a lifetime of together.',
  },

  /* -------------------------------------------------------- Celebrations
     status: 'completed' → shown as memories
     status: 'upcoming'  → shown as invitations
     theme:  'meethi' | 'engagement' | 'pithi' | 'chundri' | 'wedding' | 'placeholder'
     ------------------------------------------------------------------- */
  events: [
    {
      id: 'meethi-jibh',
      status: 'completed',
      theme: 'meethi',
      name: 'Meethi Jibh',
      kicker: 'A sweet first step',
      date: '2025-05-06',   // 6 May 2025 // e.g. '2026-03-14' — leave empty to show "Date to be added"
      dateLabel: '',
      venue: '',
      description:
        'The first sweet step — two families, one mithai box and a lot of smiles.',
      photos: [
        { src: '', file: 'assets/images/events/meethi-jibh/meethi-jibh-01.jpg', alt: 'Meethi Jibh', ratio: '4/5', caption: '' },
        { src: '', file: 'assets/images/events/meethi-jibh/meethi-jibh-02.jpg', alt: 'Meethi Jibh', ratio: '1/1', caption: '' },
        { src: '', file: 'assets/images/events/meethi-jibh/meethi-jibh-03.jpg', alt: 'Meethi Jibh', ratio: '3/4', caption: '' },
      ],
      video: { src: '', file: 'assets/video/meethi-jibh.mp4', poster: '' },
    },
    {
      id: 'engagement',
      status: 'completed',
      theme: 'engagement',
      name: 'Engagement',
      kicker: 'A promise, made official',
      date: '2025-05-08',   // 8 May 2025
      dateLabel: '',
      venue: '',
      description:
        'Rings, blessings and the moment it all became real.',
      photos: [
        { src: '', file: 'assets/images/events/engagement/engagement-01.jpg', alt: 'Engagement', ratio: '3/2', caption: '' },
        { src: '', file: 'assets/images/events/engagement/engagement-02.jpg', alt: 'Engagement', ratio: '4/5', caption: '' },
        { src: '', file: 'assets/images/events/engagement/engagement-03.jpg', alt: 'Engagement', ratio: '4/5', caption: '' },
      ],
      video: { src: '', file: 'assets/video/engagement.mp4', poster: '' },
    },
    {
      id: 'janoi-mandvo-pithi',
      status: 'upcoming',
      theme: 'pithi',
      name: 'Janoi Sanskar · Mandvo & Pithi',
      shortName: 'Janoi · Mandvo & Pithi',
      kicker: 'Tradition, blessings and a lot of fun',
      /* Two ceremonies on one afternoon. Each part gets its own billing. */
      parts: [
        {
          title: 'Janoi Sanskar',
          of: 'Dhyey',
          relation: 'Meera\u2019s little brother',
          note: 'The sacred-thread ceremony \u2014 a proud and beautiful milestone for Dhyey, as he receives the janoi with the blessings of the whole family.',
        },
        {
          title: 'Mandvo & Pithi',
          of: 'Meera',
          relation: 'The bride',
          note: 'The mandvo is set up and the haldi comes out \u2014 a bright, joyful afternoon of turmeric, songs and a lot of laughter.',
        },
      ],
      date: '2026-01-28',
      time: '15:00',
      timeLabel: '3:00 PM onwards',
      confirmed: true,
      venueId: 'nilkhnat',
      description:
        'One afternoon, two family milestones: the Janoi Sanskar of Dhyey, Meera’s little brother, followed by Meera’s Mandvo and Pithi. Come ready for blessings, laughter and a little turmeric.',
      asPrinted: 'Janoi Sanskar of Dhyey / Mandvo and pithi of Meera — 28 January, 2026 at Nilkhnat Party Plot, 150ft Ring Road, 3:00 pm onwards',
    },
    {
      id: 'chundri-vidhi',
      status: 'upcoming',
      theme: 'chundri',
      name: 'Chundri Vidhi',
      kicker: 'Together with our families',
      parts: [{ title: 'Chundri Vidhi', of: 'Karan & Meera' }],
      date: '2026-01-29',
      time: '10:00',
      timeLabel: '10:00 AM onwards',
      confirmed: true,
      venueId: 'parvan',
      description:
        'A graceful morning ritual in which Meera is draped in the chundri — a quiet, beautiful moment of blessing before the wedding.',
      // The invitation printed this venue as "Parvan Party Plot, Parvan Party Plot";
      // the address (150ft Ring Road) is the same venue as the wedding.
      asPrinted: 'chundri vidhi of Karan & Meera — 29 January, 2026 at Parvan Party Plot, Parvan Party Plot, 10:00 am onwards',
    },
    {
      id: 'wedding',
      status: 'upcoming',
      theme: 'wedding',
      name: 'Wedding',
      kicker: 'With Shreenathji’s divine krupa',
      parts: [{ title: 'Wedding', of: 'Karan & Meera' }],
      date: '2026-01-29',
      time: '17:00',
      timeLabel: '5:00 PM onwards',
      confirmed: true,
      venueId: 'parvan',
      description:
        'With Shreenathji’s divine krupa, we celebrate a beautiful union of love and families. Join us as Karan and Meera take their pheras and begin forever.',
      asPrinted: 'Wedding of Karan & Meera — 29 January, 2026 at Parvan Party Plot, 150ft Ring Road, 5:00 pm onwards',
    },
  ],

  /* -------------------------------------------------------------- Venues
     Only details printed on the invitation are used. No coordinates are
     invented. "Get directions" opens Google Maps navigation to name +
     address (+ city). For a precise route, paste the venue's coordinates
     into `destination` (Google Maps → long-press the pin → copy the numbers).
     ------------------------------------------------------------------- */
  venues: {
    nilkhnat: {
      name: 'Nilkhnat Party Plot', // spelled as printed on the invitation
      address: '150ft Ring Road',
      city: '', // ⚠ add the city to make map links precise
      mapsUrl: '', // optional: the venue's Google Maps share link
      destination: '', // optional: exact pin for directions, e.g. '22.2734,70.7512' (copy from Google Maps)
      notes: '',
      confirmed: true,
    },
    parvan: {
      name: 'Parvan Party Plot',
      address: '150ft Ring Road', // as printed on the Wedding page of the PDF
      city: '',
      mapsUrl: '',
      destination: '',
      notes: '',
      confirmed: true,
    },
  },

  /* ------------------------------------------------------------ Gallery
     category: couple | meethi-jibh | engagement | family | wedding | bts
     size: 'tall' | 'wide' | 'square' | 'feature' | 'cinema' (layout hint)
     type: 'image' (default) | 'video'
     ------------------------------------------------------------------- */
  gallery: {
    title: 'Moments, kept',
    intro: 'A growing collection of the days that brought us here. Photographs will be added after each celebration.',
    categories: [
      { id: 'all', label: 'All' },
      { id: 'couple', label: 'Karan & Meera' },
      { id: 'meethi-jibh', label: 'Meethi Jibh' },
      { id: 'engagement', label: 'Engagement' },
      { id: 'family', label: 'Family' },
      { id: 'wedding', label: 'Wedding' },
      { id: 'bts', label: 'Behind the scenes' },
    ],
    items: [
      { category: 'couple', size: 'feature', src: '', file: 'assets/images/gallery/couple/couple-01.jpg', alt: 'Karan and Meera', caption: 'Karan & Meera' },
      { category: 'couple', size: 'tall', src: '', file: 'assets/images/gallery/couple/couple-02.jpg', alt: 'Karan and Meera', caption: '' },
      { category: 'meethi-jibh', size: 'square', src: '', file: 'assets/images/gallery/meethi-jibh/meethi-jibh-01.jpg', alt: 'Meethi Jibh', caption: 'Meethi Jibh' },
      { category: 'engagement', size: 'tall', src: '', file: 'assets/images/gallery/engagement/engagement-01.jpg', alt: 'Engagement', caption: 'Engagement' },
      { category: 'family', size: 'wide', src: '', file: 'assets/images/gallery/family/family-01.jpg', alt: 'Family', caption: 'The families' },
      { category: 'bts', size: 'square', src: '', file: 'assets/images/gallery/behind-the-scenes/bts-01.jpg', alt: 'Behind the scenes', caption: '' },
      { category: 'engagement', size: 'square', src: '', file: 'assets/images/gallery/engagement/engagement-02.jpg', alt: 'Engagement', caption: '' },
      { category: 'couple', size: 'cinema', src: '', file: 'assets/images/gallery/couple/couple-wide-01.jpg', alt: 'Karan and Meera', caption: '' },
      { category: 'meethi-jibh', size: 'tall', src: '', file: 'assets/images/gallery/meethi-jibh/meethi-jibh-02.jpg', alt: 'Meethi Jibh', caption: '' },
      { category: 'family', size: 'square', src: '', file: 'assets/images/gallery/family/family-02.jpg', alt: 'Family', caption: '' },
      { category: 'engagement', size: 'wide', type: 'video', src: '', file: 'assets/video/engagement-film.mp4', poster: '', alt: 'Engagement film', caption: 'Engagement film' },
      { category: 'wedding', size: 'tall', src: '', file: 'assets/images/gallery/wedding/wedding-01.jpg', alt: 'Wedding', caption: 'Coming soon' },
      { category: 'bts', size: 'tall', src: '', file: 'assets/images/gallery/behind-the-scenes/bts-02.jpg', alt: 'Behind the scenes', caption: '' },
      { category: 'wedding', size: 'square', src: '', file: 'assets/images/gallery/wedding/wedding-02.jpg', alt: 'Wedding', caption: '' },
    ],
  },

  /* --------------------------------------------------------- Invitation */
  invitation: {
    sealHint: 'Tap to open the invitation',
    opening: 'With the blessings of Shreenathji and the love of our elders',
    request: 'request the pleasure of your company at the wedding of',
    message:
      'Your presence is the blessing we hope for most. Come celebrate with us — the rituals, the music, the food and the beginning of forever.',
    eventId: 'wedding', // which event's date & venue to print
    families: [
      { label: 'The bride’s family', names: 'Kotak family' },
      { label: 'The groom’s family', names: 'Kanani family' },
    ],
  },

  /* ------------------------------------------------------------- Contact
     The WhatsApp button on the invitation opens a chat with this number
     (country code + number, digits only). */
  contact: {
    whatsapp: '919712378086',
    whatsappLabel: '+91 97123 78086',
    whatsappGreeting: 'Jai Shree Krishna! I have a question about the wedding of Karan & Meera.',
  },

  /* --------------------------------------------------------------- Music
     Background music starts only when a guest taps "Enter with music" (or
     the speaker button) — browsers do not allow autoplay.
     • `youtube`: the ID of a YouTube video (the part after youtu.be/). Its audio
       plays hidden in the background through YouTube's own embedded player.
       If it cannot load (offline, or the owner disabled embedding), the
       built-in music below is used instead.
     • To use your own track (e.g. a Pushtimarg / Krishna bhajan instrumental
       you have the rights to), put the file at assets/audio/bhajan.mp3 and set
       `src: 'assets/audio/bhajan.mp3'`.
     • Leave `src` empty to use the built-in soft flute & tanpura (raga Yaman)
       that plays generated live in the browser — no file needed. */
  music: {
    enabled: true,
    youtubeStart: 30, // seconds into the video where the music begins (and where it loops back to)
    youtube: '', // optional: a YouTube video ID instead of a file (needs internet; may not play from a local file) // YouTube video whose audio plays in the background (leave '' to disable)
    src: 'assets/audio/bhajan.mp3', // your own audio file — put it at this path
    startAt: 10, // seconds into the file where the music begins (and loops back to); use 0 to play from the start
    title: 'Krishna bhajan — instrumental',
    volume: 0.55,
  },

  /* -------------------------------------------------------------- Footer */
  footer: {
    signoff: 'With love, from both families',
    contacts: [
      // { label: 'Bride’s family', name: '', phone: '' },
    ],
  },
};
