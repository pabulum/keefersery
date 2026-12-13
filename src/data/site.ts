/** Single source of truth for identity. Read by the layout's JSON-LD, the footer, and the RSS feed. */

export const SITE = {
  name: "Keefer Sery",
  domain: "keefersery.com",
  url: "https://keefersery.com",

  /**
   * Default <meta name="description"> for every page without its own, the schema.org
   * `description`, and the home page's link-preview text. It is read cold, under a
   * title that is only the name, so it has to say what the site holds.
   *
   * There is deliberately no role or job title here, and no page headlines one. The
   * home page used to lead with "Product engineer". It lost because a title is a
   * claim about how to file the person, and these labels date fast and mean something
   * different at every company; the projects describe the work more exactly. The
   * intro still says what the day job is, once, in a plain sentence.
   */
  tagline:
    "Personal software projects, each with a note on what the problem turned out to be.",

  /** Routed through Cloudflare Email Routing. Keep catch-all off there. */
  email: "me@keefersery.com",

  /**
   * Named in the intro and emitted as schema.org `worksFor`, which is the strongest
   * entity-disambiguation signal available for an uncommon personal name. This is a
   * personal site, not an employer channel — the footer disclaimer says so.
   */
  employer: {
    name: "Bank of America",
    url: "https://www.bankofamerica.com",
    title: "Software Engineer III",
  },

  /** Rendered with rel="me". Each profile must link back here for the verification to hold. */
  profiles: [
    { label: "GitHub", url: "https://github.com/pabulum", handle: "@pabulum" },
    // { label: 'LinkedIn', url: 'https://www.linkedin.com/in/YOUR-SLUG/', handle: 'in/YOUR-SLUG' },
  ],

  /**
   * Repos the activity feed and project ranking pull from.
   *
   * A superset of what `PROJECTS` names: a repo listed here shows up in the activity
   * feed and the commit total whether or not it has a card, so work in progress is
   * visible before there is anything worth writing an insight about.
   */
  repos: [
    "pabulum/vibelock",
    "pabulum/SlowYourRoll",
    "pabulum/resiege",
    "pabulum/zonematch",
    "pabulum/kith",
  ],
} as const;
