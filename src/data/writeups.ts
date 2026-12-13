// ============================================================
// writeups.ts: Source of truth for writeup listing entries
// ============================================================

export interface WriteupEntry {
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string;        // MM-DD or full date display string
  readTime: string;
  tags: string[];
  href: string;        // link to the writeup page
  external?: boolean;  // if true, opens in new tab
}

export const writeups: WriteupEntry[] = [
  {
    id: "bug-bounty-2026",
    slug: "bug-bounty-2026",
    title: "How Two Months of Bug Bounty Hunting Changed How I Test",
    description:
      "A general look at my first two months of bug bounty hunting. Authorization testing across accounts and tenants, reports closed as duplicates or out of scope and how I now prepare before testing a target.",
    date: "12-14",
    readTime: "6 min read",
    tags: ["BLOG", "BUG BOUNTY", "AUTHORIZATION", "MULTI-TENANT"],
    href: "/writeups/bug-bounty-2026.html",
  },
  {
    id: "oss-security-2026",
    slug: "oss-security-2026",
    title: "Reading Code Nobody Asked Me To: Open Source Security Work, 2026",
    description:
      "29 merged pull requests, mostly security fixes, in projects I do not own. Every merged PR grouped by bug type: SSRF, open redirect, missing authorization, command injection, leaked credentials and abuse.",
    date: "12-14",
    readTime: "10 min read",
    tags: ["BLOG", "OPEN SOURCE", "APPSEC", "SSRF", "ACCESS CONTROL"],
    href: "/writeups/oss-security-2026.html",
  },
  {
    id: "fam-ctf-2026",
    slug: "fam-ctf-2026",
    title: "FAM CTF 2026: Full Challenge Writeup",
    description:
      "Complete technical writeup of all six FAM CTF challenges covering Android static analysis, Firebase authentication and App Check, native reverse engineering, API request signing, JWT privilege escalation, SSRF and cloud exploitation.",
    date: "07-08",
    readTime: "25 min read",
    tags: ["CTF", "ANDROID", "REVERSE ENGINEERING", "FIREBASE", "WEB SECURITY", "CLOUD"],
    href: "/writeups/fam-ctf-2026.html",
  },
];

