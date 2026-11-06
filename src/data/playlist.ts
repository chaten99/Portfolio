export type Track = {
  title: string;
  artist?: string;
  /** Path under /public, e.g. "/music/my-song.mp3". */
  src: string;
};

/**
 * Songs for the floating music player (hover it for previous / next).
 * Drop audio files into /public/music and add an entry here.
 *
 * Kevin MacLeod tracks are from incompetech.com, licensed under
 * Creative Commons: By Attribution 4.0 — credited in the footer.
 */
export const playlist: Track[] = [
  { title: "I Was Never There", src: "/iwasneverthere.mp3" },
  { title: "Dreamy Flashback", artist: "Kevin MacLeod", src: "/music/dreamy-flashback.mp3" },
  { title: "Lobby Time", artist: "Kevin MacLeod", src: "/music/lobby-time.mp3" },
  { title: "Wallpaper", artist: "Kevin MacLeod", src: "/music/wallpaper.mp3" },
  { title: "Inspired", artist: "Kevin MacLeod", src: "/music/inspired.mp3" },
  { title: "Bright Wish", artist: "Kevin MacLeod", src: "/music/bright-wish.mp3" },
];

export const MUSIC_CREDIT =
  'Music: "Dreamy Flashback", "Lobby Time", "Wallpaper", "Inspired", "Bright Wish" by Kevin MacLeod (incompetech.com), CC BY 4.0';
