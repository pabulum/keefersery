/**
 * Hand-written project metadata.
 *
 * Everything quantitative — commit counts, date ranges, activity — comes from the
 * GitHub API at build time (see src/lib/github.ts). What lives here is the part a
 * machine can't derive: what the thing is, and why it was interesting to build.
 *
 * `insight` is the load-bearing field. Most portfolio sites list what a project does;
 * the differentiator is the reasoning behind it. Keep it to one specific, falsifiable
 * claim — the kind of thing that makes a reader want to open the repo.
 */

export type Project = {
  /** Display name. */
  name: string;
  /**
   * The owner/repo it is built in, primary first.
   *
   * A list rather than a string because a project is not always one repository —
   * Resiege ships as two, split by who installs which half. The card folds their
   * activity together (see `mergeActivity`) rather than naming one and quietly
   * reporting only its numbers, which would understate the work in exactly the way
   * this file is not allowed to.
   */
  repos: [string, ...string[]];
  /**
   * Deployed, clickable instance. Optional: not everything here is a web app, and a
   * placeholder URL is worse than none — links.yml checks every one of these weekly,
   * so a made-up link becomes a link-rot issue rather than a missing feature. Without
   * one the card's title and its call to action fall back to the repository.
   */
  liveUrl?: string;
  /** One line: what it is, for whom. */
  tagline: string;
  /** The non-obvious problem and how it was solved. Two or three sentences, max. */
  insight: string;
  /** Stack chips. Order matters — most distinctive first. */
  stack: string[];
  /** Set false to hide without deleting. */
  pinned: boolean;
};

export const PROJECTS: Project[] = [
  {
    name: "Vibelock",
    repos: ["pabulum/vibelock"],
    liveUrl: "https://pabulum.github.io/vibelock/",
    tagline: "Item builds for Deadlock, generated from live match data.",
    insight:
      "Deadlock build guides rank items by win rate, but an item's win rate mostly reflects *when* it gets bought. Expensive items are only affordable to players who are already ahead, so they collect wins those players were headed for anyway. In live match data, an item's raw win rate tracks its buyers' chance of winning at the moment of purchase (r ≈ 0.91). Vibelock scores each item only against purchases made at a similar net worth, then fills each phase of the build within the gold a player typically has by then, since the five best items rated one at a time rarely add up to a build anyone can afford.",
    stack: ["React", "TypeScript", "TanStack Query", "Vite", "Valibot"],
    pinned: true,
  },
  {
    name: "Slow Your Roll",
    repos: ["pabulum/SlowYourRoll"],
    liveUrl: "https://pabulum.github.io/SlowYourRoll/",
    tagline: "Expected-value tracker for World of Warcraft bonus rolls.",
    insight:
      "A bonus roll buys one extra chance at a boss's loot. The usual advice is to spend it where you have the most upgrades, or where your best-in-slot item drops, and both ignore that a roll draws from the boss's entire loot table. A long list of upgrades dilutes each individual chance, and a small shot at a big upgrade is often worth less than a good shot at a modest one. Slow Your Roll works out what a roll is worth on average, then uses that number to decide which boss to spend it on, whether the guaranteed item in your weekly vault beats rolling, and whether switching loot specialization would improve the pool.",
    stack: [
      "Vanilla JS",
      "TypeScript (checkJs)",
      "Zero-build static",
      "Node test runner",
    ],
    pinned: true,
  },
  {
    name: "Resiege",
    // Two repos, one project. The split is by who installs which half — resiege is what
    // a player installs, zonematch is what a server operator runs — which is a packaging
    // decision, not two pieces of work, so it reads as one card.
    repos: ["pabulum/resiege", "pabulum/zonematch"],
    tagline:
      "Quality-of-life patches and a revived multiplayer lobby for Dungeon Siege (2002).",
    insight:
      "Reviving a dead game usually stalls on its matchmaking server, but Dungeon Siege never hardcoded one. The server's address is a plain INI setting, gun_server, so pointing the game at a self-hosted lobby needs no binary patch or DNS hijack. The harder part is that ZoneMatch only ever handled *discovery*. It hands out addresses and the games run peer-to-peer over DirectPlay 8, so a faithful revival lists games that nobody behind NAT can join, and one that is safe to run in 2026 has to relay the traffic so players never see each other's addresses. Resiege also rewrites the game's own tank archives directly from Linux, with no Siege Editor and no Windows toolchain, mostly to turn on things the game already ships but never offers you.",
    stack: ["Python", "Zig", "x86 assembly", "DirectPlay 8", "Wine/Proton"],
    pinned: true,
  },
  {
    name: "Kith",
    repos: ["pabulum/kith"],
    // No liveUrl: Kith is a desktop program, and its releases page is a download, not
    // an app to open. The title and links fall back to the repository, whose README
    // links the downloads.
    tagline:
      "Peer-to-peer screen streaming between friends, on Linux and Windows.",
    insight:
      "Kith has no server keeping track of who's live. Each copy keeps a Media over QUIC session open to every friend who's online, so starting a stream announces it on all of those sessions at once, and that announcement is the notification. Every keyframe starts a new group in the stream, so a viewer whose connection stalls can skip ahead to a newer group after a wait it chooses, and stays close to live.",
    stack: ["Rust", "Media over QUIC", "iroh", "LL-HLS", "egui"],
    pinned: true,
  },
];

export const PINNED = PROJECTS.filter((p) => p.pinned);
