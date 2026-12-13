import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Cursor from './components/layout/Cursor';
import { Tag, Figure, SectionTitle, SectionHeading, Paragraph, Keywords, Stat } from './components/article/parts';

interface Entry { name: string; paras: string[] }
interface Group { title: string; intro?: string[]; entries: Entry[]; keywords: string }

const groups: Group[] = [
  {
    title: 'AOSC: a polkit bug in a Linux distro tool',
    entries: [{
      name: '',
      paras: [
        'AOSC is the community behind AOSC OS, a Linux distribution. Its amo tool asks polkit whether a caller may do a privileged action. It uses the zbus_polkit crate for this. That crate had a bug (RUSTSEC-2026-0278). It sent the caller\'s uid to polkit as an unsigned D-Bus type instead of a signed one. Polkit ignored the uid and looked the caller up by process id only. If the original process exited and another process reused its pid before the lookup, the new process could get authorized in its place.',
        'The fix was in version 5.1.0 of the crate. The version bound in amo already allowed it. So my PR was a lockfile update plus a clear write-up of why it matters for this tool. I checked that the diff touched only the zbus_polkit entry. A maintainer merged it on 8 September. AOSC later invited me to join their GitHub organization.',
      ],
    }],
    keywords: 'polkit, D-Bus, pid reuse, RUSTSEC advisory, Rust, dependency security.',
  },
  {
    title: 'SSRF: making a server fetch things it should not',
    intro: ['Server-side request forgery means a user gives the server a URL and the server fetches it from inside the private network. The usual target is a cloud metadata address such as 169.254.169.254. Four of my PRs fix this.'],
    entries: [
      { name: 'ragflow', paras: ['The shared URL guard resolved the hostname and rejected any address that was not globally routable. It never looked at the IPv4 address hidden inside an IPv6 transition address. A name that resolves to 64:ff9b::a9fe:a9fe (NAT64) or 2002:7f00:1::1 (6to4) passed the guard. On an IPv6-only cluster with NAT64 that address reaches the metadata service or a local port. I made the guard unwrap 6to4, NAT64, Teredo and the old IPv4-compatible form in both the Python and the Go copy. A NAT64 address that wraps a public IPv4 still works. IPv6-only deployments keep their outbound access.'] },
      { name: 'mcpproxy-go', paras: ['Same bug class in a different project. The single isBlockedIP function behind three layers of checks never unwrapped these addresses. A registry source URL with a 6to4 or NAT64 host could make the daemon fetch from the metadata address. I applied the same unwrapping and added tests.'] },
      { name: 'mediaflow-proxy', paras: ['The guard on the /proxy/forward route only checked whether the host was already a numeric IP. A hostname that resolves to a private address (a service like nip.io does this) was never checked at all. The /proxy/stream route had no guard. Both now resolve the name first and check every address it returns. I left the HLS and transcode endpoints for a later design. They work with URLs inside manifest files. That is a harder problem and I said so in the PR.'] },
      { name: 'helloworld', paras: ['The unfurl route fetched any URL a logged-in user pasted. It fetched the oEmbed link too. A user could aim it at localhost or the metadata address and read the answer in the preview. I added a helper that resolves the host and refuses loopback, private and link-local results. It only allows http and https. I also wrote in the PR that a DNS check is not a connection-level check. A DNS rebinding attack is not covered. I preferred to state a known limit over claiming full coverage.'] },
    ],
    keywords: 'SSRF, IPv6 transition addresses, NAT64, 6to4, cloud metadata, DNS resolution, Python, Go, TypeScript.',
  },
  {
    title: 'Open redirect',
    entries: [
      { name: 'jsreport', paras: ['The login code rejected a returnUrl that started with // or a scheme. Browsers strip tab, newline and carriage return characters from a URL before they parse it. So /\\t/evil.com passed the check and the browser read it as //evil.com. I reproduced it with a small server and a real browser. Then I added the tab and newline cases to the existing tests.'] },
      { name: 'autowrx', paras: ['Three GitHub login handlers took an origin from the query string and redirected to it with no check. I checked it against the same CORS_ORIGINS allowlist the app already used for cross-origin requests. If the origin is not on the list the handler falls back to the configured client URL. I moved the allowlist check into one shared function so both places use it.'] },
    ],
    keywords: 'open redirect, OAuth and SSO callbacks, URL parsing differences, allowlist.',
  },
  {
    title: 'Missing authorization',
    intro: ['This is the biggest group. In each case a check existed on one route and was missing on a sibling.'],
    entries: [
      { name: 'NextChat', paras: ['A file with "use server" at the top makes every exported function callable over HTTP as a Next.js Server Action. One of them wrote a caller-supplied command to a config file and spawned it as a process. A guard function called isMcpEnabled() already existed but nothing called it. That meant remote code execution on any deployment, even one that never turned MCP on. Now every exported action calls the guard first. I added a test that calls each action with the feature off.'] },
      { name: 'zealot', paras: ['The show action checked the channel password before it redirected. The download action that serves the file had no check of its own. A request with only the release id and file name returned a protected file. I mirrored the existing check and wrote a request spec that fails without it. I also had to add a missing gem to the Gemfile so the spec could load.'] },
      { name: 'Lunalytics', paras: ['A private status page could be read by an account an admin never approved. A session older than 60 days could read it too. The route checked that the cookie matched a session and that the user existed. The middleware that also checks "verified" and "session age" was mounted after it. The API token branch had a second bug. It looked up the session cookie and not the token. So tokens never worked on private pages and the request ended in a 500. I fixed both and added tests.'] },
      { name: 'allchat', paras: ['Every compute route used verifyToken except /convert-to-stl. It wrote the request body to a temp file and ran the real OpenSCAD binary on it. No login was needed. OpenSCAD can read local files through import(). I added the auth check and a 15 second timeout. I also moved the temp file cleanup into a finally block and updated the front end to send the header.'] },
      { name: 'jelu', paras: ['The server let any logged-in user browse the file system and read files by path. While I fixed that I found a worse form of the same bug. The code copied any absolute path given as a book or author image into a folder that is served without login. That allowed reading any file the server could read. I added an allowed-dirs setting. All paths go through one check that resolves symlinks and .. before it compares them. The maintainer had picked this design in the issue.'] },
      { name: 'node-red-contrib-chatbot', paras: ['The GraphQL endpoint accepted a token if it matched any stored record. It never looked at the expiry date. So an expired token kept working. I moved the check into a helper that rejects expired tokens and compares in constant time. Tokens saved with no date keep working. A date that cannot be read counts as expired.'] },
    ],
    keywords: 'broken access control, authentication, middleware ordering, path traversal, token expiry, Next.js server actions, Rails, Kotlin, Node-RED.',
  },
  {
    title: 'Command injection',
    entries: [
      { name: 'anyCiCd (two PRs)', paras: [
        'This is a webhook server that runs a script when a repository event arrives. It built the shell command as a string and put the JSON payload in single quotes. A single quote in any field (a commit message, a branch name, an issue title) broke out of the quotes and ran as shell code. Anyone who could push a commit or open an issue could run commands on the server. The first PR runs the script with spawnSync and the payload as one argument. No shell is involved.',
        'The second PR was larger (670 lines) and went through two review rounds with the maintainer. Every hook now gets the payload on stdin and in a private temp file. The path is in ANYCICD_PAYLOAD_FILE. On Windows the hook starts by file type from a fixed list. A path with characters that cmd.exe treats as syntax is refused. A follow-up PR for startup checks, a minimal environment and a timeout is open now.',
      ] },
      { name: 'ncpa', paras: ['This is the Nagios monitoring agent. Two admin endpoints built a sed -i command from a form value and ran it with shell=True. A single quote in the value broke out. The admin check only looked at session state. In a default install the normal API token was enough to get that session. So anyone who could reach the API could run commands. I removed the shell. The two functions now edit the config file in Python, the same way the Windows code path already did. I added a test.'] },
    ],
    keywords: 'command injection, shell=True, argv, quoting, Node.js, Python, Windows cmd.exe, webhooks.',
  },
  {
    title: 'Credentials and secrets',
    entries: [
      { name: 'needle', paras: ['This HTTP client keeps the username and password so it can answer a 401. On a redirect to another origin it removed the Authorization header but kept the stored credentials. If the new site answered 401 with a Basic challenge, needle retried with the password. A Digest challenge leaks a hash that can be attacked offline. I cleared the stored credentials in both places where the header is removed. The test uses two local servers.'] },
      { name: 'django-axes', paras: ['The setting that hides the password field in stored attempts matched the exact field name. A form with a prefix sends prefix-password. So Axes saved the real password in the database. The match now also accepts the -name ending that Django uses for prefixes.'] },
      { name: 'filemat', paras: ['The helpers behind every token the app makes (session tokens that last a year, login tokens, MFA backup codes, one-time codes, share tokens) used Kotlin\'s normal random generator. It is fast but predictable. With the same seed it gives the same output. I switched to SecureRandom and added tests that show the difference.'] },
    ],
    keywords: 'credential leak, redirects, Digest and Basic auth, logging secrets, CSPRNG.',
  },
  {
    title: 'Abuse and denial of service',
    entries: [
      { name: 'jambonz', paras: ['The rate limiter keyed on the X-Real-IP header. Any client can set that header. A new fake value on each request gave each request its own bucket. So the limit never applied. I changed it to req.ip, which follows the app\'s trusted-proxy setting. It was a two line change. I tested it with a small harness: five spoofed requests all passed before and three were blocked after.'] },
      { name: 'aioquic', paras: ['A QUIC Version Negotiation packet always has version 0. The server treated that as an unsupported version and answered with another Version Negotiation packet. Two servers with spoofed source addresses could bounce packets forever. I excluded that packet type from the check. The test fails on the old code and passes now.'] },
      { name: 'BossConsole', paras: ['The code that unpacks a downloaded Chromium archive already refused paths outside the target folder. It had no limit on bytes streamed, entry count or directory depth. I added caps for all three against zip bombs.'] },
    ],
    keywords: 'rate limiting, header spoofing, reflection and amplification, zip bomb, QUIC.',
  },
  {
    title: 'Hardening',
    entries: [
      { name: 'django-guardian', paras: ['The admin mixin only checked the model change permission for its object permission views. So any staff user who could edit an object could also edit everyone\'s permissions on it. An earlier fix changed the default and was reverted because some sites rely on the old behavior. I did not repeat that. I added a new opt-in mixin that wraps all three views with the matching guardian check. Existing classes are unchanged. I added tests for the allowed and denied cases and a docs section.'] },
    ],
    keywords: 'Django admin, object permissions, backward compatibility.',
  },
  {
    title: 'Small fixes that still matter',
    entries: [
      { name: 'pyjwt', paras: ['A connection that drops halfway through a JWKS download raised a raw IncompleteRead. The method promises a PyJWKClientConnectionError. I widened the except clause and added a regression test.'] },
      { name: 'tox-ini-fmt', paras: ['It read tox.ini in the locale encoding. That crashed on valid UTF-8 files on Windows. It now reads and writes UTF-8.'] },
      { name: 'pipx and pypa/build', paras: ['The Windows PIPX_HOME default in the pipx docs was missing a path part. The build docs showed doubled backslashes in a pip config path because reStructuredText does not treat them as escapes in inline literals.'] },
      { name: 'sigstore-python and mitmproxy', paras: ['The sigstore setup guide told people to cd sigstore after a clone that creates sigstore-python. Two links in it were dead. I traced both to the commits that caused them. For mitmproxy I added one sentence about the Microsoft Store listing that CI already publishes.'] },
    ],
    keywords: '',
  },
];

const learned = [
  'Most of these bugs are small. A missing check. A guard that misses one address form. A value trusted because the client sent it. A good PR for them is small too. It explains the bug in plain words and has a test that fails before and passes after. It also says what it did not fix.',
  'I learned to say what I could not verify. Several PRs say which tests I could not run and which attack the fix does not cover. Maintainers answer faster when they do not have to find that out.',
  'I also learned that a closed PR is normal. 16 of mine were closed. Some maintainers fixed the bug their own way and credited me. Some projects have rules about contributions. I read those first now.',
  'Next year I want fewer drive-by fixes and more depth in a few projects. The anyCiCd work is the model for that. It started as one command injection fix and became a longer talk with the maintainer about how hooks should be launched.',
];

export default function OssSecurityArticle() {
  useEffect(() => {
    document.documentElement.classList.add('lenis');
    window.scrollTo(0, 0);
  }, []);

  const tags = ['OPEN SOURCE', 'APPSEC', 'SSRF', 'ACCESS CONTROL', 'COMMAND INJECTION'];

  return (
    <>
      <Cursor />
      <div className="paper-texture" />
      <div className="grid-bg" />
      <Navbar />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ minHeight: '100vh', paddingTop: 140, paddingBottom: 80, position: 'relative', zIndex: 1 }}
      >
        <article className="container-main" style={{ maxWidth: 820, margin: '0 auto' }}>
          <a
            href="/writeups.html"
            data-cursor-hover
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.1em',
              textTransform: 'uppercase', color: 'var(--accent)', textDecoration: 'none',
              marginBottom: 48, transition: 'color 0.2s ease', cursor: 'none',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--accent)')}
          >
            ← Back to Writeups
          </a>

          <header style={{ marginBottom: 48 }}>
            <p className="label-mono" style={{ marginBottom: 16 }}>BLOG</p>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 'clamp(2rem, 5vw, 3.2rem)', letterSpacing: '-0.03em',
              textTransform: 'uppercase', color: 'var(--text-primary)', lineHeight: 1.05, marginBottom: 20,
            }}>
              Reading Code Nobody Asked Me To: Open Source Security Work, 2026
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: 8, fontWeight: 500 }}>
              Aroh Maurya
            </p>
            <p className="label-mono" style={{ marginBottom: 24, fontSize: '0.68rem' }}>
              14 DECEMBER 2026 · 10 MIN READ
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {tags.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
          </header>

          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.25rem', lineHeight: 1.6, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 32 }}>
            29 merged pull requests, mostly security fixes, in projects I do not own.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 32 }}>
            <Stat value="72" label="PULL REQUESTS SENT" />
            <Stat value="29" label="MERGED" />
            <Stat value="27" label="STILL OPEN" />
            <Stat value="16" label="CLOSED, NOT MERGED" />
          </div>

          <Paragraph>
            This year I sent 72 pull requests to open source projects. 29 are merged. 27 are still open and 16 were closed without a merge. Most of the merged ones fix security bugs. A few fix small bugs or docs.
          </Paragraph>
          <Paragraph>
            I did not go looking for a famous project. I read code of tools people really run and looked for one kind of mistake: a check that exists in one place but is missing in the place next to it. Below is every merged PR, grouped by the kind of bug.
          </Paragraph>

          <Figure
            src="/oss-security-2026/contributions.svg"
            alt="GitHub contribution heatmap for aroh3006 over the last year"
            caption="My GitHub contribution graph for the last year (snapshot from 14 December 2026)."
          />

          {groups.map((g) => (
            <section key={g.title}>
              <SectionTitle>{g.title}</SectionTitle>
              {g.intro?.map((p, i) => <Paragraph key={i}>{p}</Paragraph>)}
              {g.entries.map((e) => (
                <div key={e.name || g.title}>
                  {e.name && <SectionHeading>{e.name}</SectionHeading>}
                  {e.paras.map((p, i) => <Paragraph key={i}>{p}</Paragraph>)}
                </div>
              ))}
              {g.keywords && <Keywords>{g.keywords}</Keywords>}
            </section>
          ))}

          <SectionTitle>What I learned</SectionTitle>
          {learned.map((p, i) => <Paragraph key={i}>{p}</Paragraph>)}
        </article>
      </motion.main>

      <Footer />
    </>
  );
}
