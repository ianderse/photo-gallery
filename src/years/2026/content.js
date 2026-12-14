/**
 * Holiday 2026 — "Zoe's Time Machine".
 *
 * film:    the short film shown at the top (plays with sound when tapped).
 * photos:  real snapshots for the strip under the film — { src, alt }.
 *          Empty = numbered placeholders. Put files in /public/2026/photos/real/.
 * tracks:  the alternating picture + description sections (same pattern as 2025).
 *          `original` is the real album cover; in the full-size viewer, clicking
 *          the picture swaps between Zoe's version and the original.
 * sideB:   "Odd jobs" — landscape stills of Zoe's careers, shown after the album.
 *          Any track may add `video: '/2026/clips/name.mp4'` — a short muted loop
 *          that plays in place of the still (the still becomes its poster).
 * bonus:   extra stills (landscape) shown last.
 * faq:     the AI FAQ at the bottom of the page (linked from under the film) — { q, a }.
 *          `a` is a string, or a list of strings and links: ['Text ', { text, href }, '.'].
 */
const content = {
  year: 2026,
  name: 'Zoe',
  title: 'Zoe’s Time Machine',
  catalog: 'Zoe Records · Cat. No. ZOE-002',
  film: {
    src: '/2026/video/zoes-time-machine.mp4',
    poster: '/2026/video/poster.jpg',
    runtime: '2:13',
  },
  intro:
    'Recorded over one very busy year, the artist — aged eighteen months — tours the greatest album covers of all time in a time-travelling stroller, and still makes it home for Christmas morning.',
  photos: [
    { src: '/2026/photos/real/snap-01.jpg', alt: 'Zoe on the front porch' },
    { src: '/2026/photos/real/snap-02.jpg', alt: 'Zoe in the playhouse' },
    { src: '/2026/photos/real/snap-03.jpg', alt: 'Zoe asleep on the couch, under her pink blanket' },
    { src: '/2026/photos/real/snap-04.jpg', alt: 'Zoe on the playground bridge' },
    { src: '/2026/photos/real/snap-05.jpg', alt: 'Zoe and the dog, sharing a dog bed' },
    { src: '/2026/photos/real/snap-06.jpg', alt: 'Zoe and the dog, cheek to cheek' },
    { src: '/2026/photos/real/snap-07.jpg', alt: 'Zoe with her stuffed animals' },
    { src: '/2026/photos/real/snap-08.jpg', alt: 'Zoe in her little chair' },
    { src: '/2026/photos/real/snap-09.jpg', alt: 'Zoe at the restaurant, toast in hand' },
    { src: '/2026/photos/real/snap-10.jpg', alt: 'Zoe going down the slide' },
    { src: '/2026/photos/real/snap-11.jpg', alt: 'Zoe on the nest swing' },
    { src: '/2026/photos/real/snap-12.jpg', alt: 'Zoe on the swing, sunhat on' },
    { src: '/2026/photos/real/snap-13.jpg', alt: 'Zoe in the hollow log' },
    { src: '/2026/photos/real/snap-14.jpg', alt: 'Zoe pulling a face' },
    { src: '/2026/photos/real/snap-15.jpg', alt: 'Zoe sticking her tongue out' },
    { src: '/2026/photos/real/snap-16.jpg', alt: 'Zoe with her bucket in the backyard' },
    { src: '/2026/photos/real/snap-17.jpg', alt: 'Zoe up on Dad’s shoulders' },
    { src: '/2026/photos/real/snap-18.jpg', alt: 'Zoe in Whoville, antlers and all' },
  ],
  tracks: [
    {
      no: '02',
      image: '/2026/photos/dark-side.jpg',
      original: '/2026/originals/dark-side.jpg',
      title: 'The Dark Side of the Moon',
      credit: 'after Pink Floyd, 1973',
      description:
        "Zoe pressed the big red button. Nobody knows what it was connected to, but the resulting rainbow has been described by Pink Floyd's lawyers as 'remarkably similar.'",
    },
    {
      no: '03',
      image: '/2026/photos/abbey-road.jpg',
      original: '/2026/originals/abbey-road.jpg',
      title: 'Abbey Road',
      credit: 'after The Beatles, 1969',
      description:
        'Zoe led the most famous walk in music history. The Beatles followed her across the zebra crossing, and two of them walked into each other trying to keep up. Traffic was held for eleven minutes. Nobody honked.',
    },
    {
      no: '04',
      image: '/2026/photos/purple-rain.jpg',
      original: '/2026/originals/purple-rain.jpg',
      title: 'Purple Rain',
      credit: 'after Prince, 1984',
      description:
        "Zoe climbed onto Prince's motorcycle all by herself, which took most of the afternoon. She is not allowed to ride it, but she is allowed to sit on it, which she considers the same thing.",
    },
    {
      no: '05',
      image: '/2026/photos/london-calling.jpg',
      original: '/2026/originals/london-calling.jpg',
      title: 'London Calling',
      credit: 'after The Clash, 1979',
      description:
        "In what critics have called 'the most punk thing a baby has ever done,' Zoe smashed a bass guitar on stage. She then asked for another one.",
    },
    {
      no: '06',
      image: '/2026/photos/ramones.jpg',
      original: '/2026/originals/ramones.jpg',
      title: 'Ramones',
      credit: 'after the Ramones, 1976',
      description:
        "Zoe joined the band under the stage name Zoe Ramone. She doesn't know any of the chords, which the others say makes her a natural fit.",
    },
    {
      no: '07',
      image: '/2026/photos/aladdin-sane.jpg',
      original: '/2026/originals/aladdin-sane.jpg',
      title: 'Aladdin Sane',
      credit: 'after David Bowie, 1973',
      description:
        'Zoe sat perfectly still for the lightning bolt — a personal best by roughly forty minutes. The make-up artist called it the easiest job of their career.',
    },
    {
      no: '08',
      image: '/2026/photos/queen-ii.jpg',
      original: '/2026/originals/queen-ii.jpg',
      title: 'Queen II',
      credit: 'after Queen, 1974',
      description:
        "Zoe took Freddie's place in rock's most dramatic group portrait. The rest of the band held the pose for the photo; Zoe held it until snack time.",
    },
    {
      no: '09',
      image: '/2026/photos/thriller.jpg',
      original: '/2026/originals/thriller.jpg',
      title: 'Thriller',
      credit: 'after Michael Jackson, 1982',
      description: 'Zoe recreated the Thriller cover with a real tiger cub. The cub was nervous. Zoe was not.',
    },
  ],
  sideB: [
    {
      no: 'B1',
      image: '/2026/stills/air-traffic-controller.jpg',
      video: '/2026/clips/air-traffic-controller.mp4',
      title: 'Air Traffic Control',
      credit: 'the tower, evening shift',
      description:
        'Zoe worked an evening shift in the control tower and cleared an entire squadron of paper aeroplanes for landing. All of them touched down safely, most of them on the runway.',
    },
    {
      no: 'B2',
      image: '/2026/stills/astronaut.jpg',
      video: '/2026/clips/astronaut.mp4',
      title: 'Mission Specialist',
      credit: 'low Earth orbit',
      description:
        'Zoe became the youngest person ever to visit the International Space Station, where she discovered that Cheerios float. She now refuses to eat them any other way.',
    },
    {
      no: 'B3',
      image: '/2026/stills/chess-vs-teddy.jpg',
      video: '/2026/clips/chess-vs-teddy.mp4',
      title: 'The Warm-Up',
      credit: 'vs. Teddy, exhibition match',
      description:
        'To prepare for the big one, Zoe played her toughest regular opponent. Teddy has never won a game, but he has never resigned one either.',
    },
    {
      no: 'B4',
      image: '/2026/stills/chess-vs-magnus.jpg',
      video: '/2026/clips/chess-vs-magnus.mp4',
      title: 'The Championship',
      credit: 'vs. Magnus Carlsen',
      description:
        'Then came the world number one. Zoe opened with a move nobody had seen before: she ate a pawn. Magnus has been thinking about it ever since.',
    },
    {
      no: 'B5',
      image: '/2026/stills/conductor.jpg',
      video: '/2026/clips/conductor.mp4',
      title: 'Opus for Pots and Pans',
      credit: 'conducted with a wooden spoon',
      description:
        'Zoe led the kitchen percussion section through a ninety-second symphony in pots and pans. It received a standing ovation from the dog. The neighbours have asked that there be no encore.',
    },
    {
      no: 'B6',
      image: '/2026/stills/food-critic.jpg',
      video: '/2026/clips/food-critic.mp4',
      title: 'The Review',
      credit: 'one star, toast',
      description:
        "Zoe was sent to review the city's finest restaurant. She ordered the toast, sent it back twice, and filed a one-word review: 'more.'",
    },
    {
      no: 'B7',
      image: '/2026/stills/sommelier.jpg',
      video: '/2026/clips/sommelier.mp4',
      title: 'The Cellar',
      credit: 'vintage: this morning',
      description:
        'Appointed head sommelier, Zoe tasted her way through the entire cellar before selecting the house pour: whole milk. Notes of milk, with a long milk finish.',
    },
    {
      no: 'B8',
      image: '/2026/stills/heist.jpg',
      video: '/2026/clips/heist.mp4',
      title: 'The Cookie Job',
      credit: 'midnight, the kitchen',
      description:
        'Zoe slipped through the laser grid in bare feet to reach the cookie jar. The getaway was clean. The crumbs were not.',
    },
  ],
  bonus: [
    {
      no: '11',
      image: '/2026/photos/blue-wave.jpg',
      video: '/2026/clips/blue-wave.mp4',
      title: 'The Big Wave',
      credit: 'live from the winter swell',
      description:
        "Zoe paddled into the biggest wave of the season and rode it all the way in. Asked about her technique, she said 'wave.'",
    },
    {
      no: '12',
      image: '/2026/photos/arsenal-signing.jpg',
      title: 'Signing Day',
      credit: 'Arsenal FC, number 9',
      description:
        'Arsenal confirmed the signing of Zoe on a long-term youth contract. She will wear the number 9 shirt, and has already eaten part of the scarf.',
    },
    {
      no: '13',
      image: '/2026/stills/arsenal-header-jump.jpg',
      title: 'The Header',
      credit: 'Arsenal 1, Chelsea 0',
      description:
        'On her debut against Chelsea, Zoe outjumped Levi Colwill and Wesley Fofana to head home the winner. Both defenders have asked to see the replay.',
    },
    {
      no: '14',
      image: '/2026/stills/world-cup-final.jpg',
      title: 'The Final',
      credit: 'World Cup, vs. Lionel Messi',
      description:
        'Zoe went toe to toe with Lionel Messi in the World Cup final and came away with the ball. Afterwards he asked to swap shirts. She asked for a snack.',
    },
  ],
  faq: [
    {
      q: 'Wait — is this real?',
      a: 'The family is real, the year is real, and Zoe really is that charming. The time travel is not. The album covers, the odd jobs and the big wave were all made with AI image and video tools.',
    },
    {
      q: 'So is that actually Zoe?',
      a: 'Yes and no. Every picture started from real photos of Zoe, which the AI used as a reference to put her into each scene. The face is hers; the motorcycle, the space station and the tiger cub are not.',
    },
    {
      q: 'Did she really meet the Beatles / Magnus Carlsen / Lionel Messi?',
      a: 'Sadly, no. Nobody on this page has met Zoe, endorsed her, or signed her to a youth contract. We hope they would be honoured.',
    },
    {
      q: 'Who made it?',
      a: 'We did, at the kitchen table, mostly after bedtime. A computer drew the pictures; we picked the ideas, wrote the jokes, threw out a lot of six-fingered hands, and edited the film.',
    },
    {
      q: 'What about the real album covers?',
      a: 'The originals belong to the artists and photographers who made them — open any cover full size and tap “The original” to see it. This is a family holiday card, not a record release, and nothing here is for sale.',
    },
    {
      q: 'Was a tiger cub harmed in the making of this card?',
      a: 'No tigers, aeroplanes, bass guitars or cookie jars were harmed. One wooden spoon has not been seen since.',
    },
    {
      q: 'I’m still having Big Feelings. What do I do?',
      a: ['Not sure, but maybe ', { text: 'start here', href: 'https://youtu.be/VvoO9-L1KA4?t=606' }, '.'],
    },
  ],
  signoff: 'Merry Christmas & a happy new year',
  signoffLine: 'With love, from our family to yours.',
};

export default content;
