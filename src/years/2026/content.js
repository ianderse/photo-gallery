/**
 * Holiday 2026 — "Zoe's Time Machine".
 *
 * film:    the short film shown at the top (plays with sound when tapped).
 * photos:  real snapshots for the strip under the film — { src, alt }.
 *          Empty = numbered placeholders. Put files in /public/2026/photos/real/.
 * tracks:  the alternating picture + description sections (same pattern as 2025).
 *          `no` matches the track listing on the printed card.
 * bonus:   extra stills (landscape) shown after the album tracks.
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
  photos: [],
  tracks: [
    {
      no: '02',
      image: '/2026/photos/dark-side.jpg',
      title: 'The Dark Side of the Moon',
      credit: 'after Pink Floyd, 1973',
      description:
        "Zoe pressed the big red button. Nobody knows what it was connected to, but the resulting rainbow has been described by Pink Floyd's lawyers as 'remarkably similar.'",
    },
    {
      no: '03',
      image: '/2026/photos/abbey-road.jpg',
      title: 'Abbey Road',
      credit: 'after The Beatles, 1969',
      description:
        'Zoe led the most famous walk in music history. The Beatles followed her across the zebra crossing, and two of them walked into each other trying to keep up. Traffic was held for eleven minutes. Nobody honked.',
    },
    {
      no: '04',
      image: '/2026/photos/purple-rain.jpg',
      title: 'Purple Rain',
      credit: 'after Prince, 1984',
      description:
        "Zoe climbed onto Prince's motorcycle all by herself, which took most of the afternoon. She is not allowed to ride it, but she is allowed to sit on it, which she considers the same thing.",
    },
    {
      no: '05',
      image: '/2026/photos/london-calling.jpg',
      title: 'London Calling',
      credit: 'after The Clash, 1979',
      description:
        "In what critics have called 'the most punk thing a baby has ever done,' Zoe smashed a bass guitar on stage. She then asked for another one.",
    },
    {
      no: '06',
      image: '/2026/photos/ramones.jpg',
      title: 'Ramones',
      credit: 'after the Ramones, 1976',
      description:
        "Zoe joined the band under the stage name Zoe Ramone. She doesn't know any of the chords, which the others say makes her a natural fit.",
    },
    {
      no: '07',
      image: '/2026/photos/aladdin-sane.jpg',
      title: 'Aladdin Sane',
      credit: 'after David Bowie, 1973',
      description:
        'Zoe sat perfectly still for the lightning bolt — a personal best by roughly forty minutes. The make-up artist called it the easiest job of their career.',
    },
    {
      no: '08',
      image: '/2026/photos/queen-ii.jpg',
      title: 'Queen II',
      credit: 'after Queen, 1974',
      description:
        "Zoe took Freddie's place in rock's most dramatic group portrait. The rest of the band held the pose for the photo; Zoe held it until snack time.",
    },
    {
      no: '09',
      image: '/2026/photos/thriller.jpg',
      title: 'Thriller',
      credit: 'after Michael Jackson, 1982',
      description: 'Zoe recreated the Thriller cover with a real tiger cub. The cub was nervous. Zoe was not.',
    },
  ],
  bonus: [
    {
      no: '11',
      image: '/2026/photos/blue-wave.jpg',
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
      image: '/2026/photos/arsenal-header.jpg',
      title: 'The Header',
      credit: 'Arsenal 1, Chelsea 0',
      description:
        'On her debut against Chelsea, Zoe outjumped Levi Colwill and Wesley Fofana to head home the winner. Both defenders have asked to see the replay.',
    },
  ],
  signoff: 'Merry Christmas & a happy new year.',
  signoffLine: 'With love, from our family to yours.',
};

export default content;
