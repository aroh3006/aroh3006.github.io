import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Cursor from './components/layout/Cursor';
import { Tag, Paragraph, Figure } from './components/article/parts';

const paras: string[] = [
  'I started bug bounty hunting about two months ago. Before that I spent time contributing to open source projects on GitHub, mostly finding and fixing security issues in other people\'s codebases. Somewhere along the way I realized I enjoyed the hunting part more than the fixing part. That realization is what pushed me to try bug bounty more seriously. I am still fairly new at this and learning something new almost every week. That is why I wanted to write down what the last two months actually looked like.',
  'A quick note before the rest of this post. Most bug bounty work happens under private rules. A lot of programs also ask you not to discuss findings publicly while they are still open. I am keeping company names and technical details out of this post on purpose. What follows is a general sense of the kind of issues I looked for, how I went about finding them and where each report ended up.',
  'My general approach has been to pick programs where I can create two or three of my own test accounts and look at how the product behaves across them. A lot of what I enjoy is authorization work. Can one account see, change or delete something that belongs to a different account, a different team or a different organization. That single question has led to most of the interesting findings I have had so far. It is the thread running through almost every report below.',
  'One program I spent a lot of time on was an open source identity and API management platform. I read through parts of the source code first, then set up my own local instance to test what I found. I focused on authorization checks across different organizations and tenants inside the same system. I sent in a handful of reports here, including a few access control gaps and a token handling problem. Some were marked as duplicates. This meant the vendor already knew about them internally. That was a nice confirmation that my instincts were pointed in the right direction. A couple of reports are still under review. I check back on those every week or two just to see where things stand.',
  'I also reported a server side request forgery issue on a document collaboration platform. This kind of bug lets a server make requests it should not be able to make on a user\'s behalf, sometimes reaching internal systems that are never meant to be reachable from the outside. That report is still open. The team has stayed responsive throughout. This has made the waiting a lot easier than I expected.',
  'On a widely used project management tool I found a way that one organization\'s project names and member details could show up for a completely different organization. It came down to how the product grouped new accounts together behind the scenes, with no real check that the grouping made sense. It was closed as not applicable. Even so, it taught me a lot about how a feature built purely for convenience, like showing you teams you might want to join, can quietly leak more than it should.',
  'A mobile analytics and session tracking company closed my report as out of scope. The access control issue I found still felt real to me when I wrote it up. That one taught me how important it is to read a program\'s scope and exclusion list carefully before spending real time on something, since the effort is the same either way whether it ends up counting or not.',
  'A few other reports landed on a budgeting app, a team chat tool and a restaurant booking platform. These were closed as informative, not applicable or out of scope. They covered things like session token reuse, invite flows that were not tied to the right email address, OAuth redirect handling and loyalty point abuse through self referrals. None of them led anywhere in the end. Each one still sharpened how carefully I read a login flow or an invite link before moving on to the next target.',
  'I also looked at two open source projects outside the usual bounty platforms. One was a web analytics tool and the other was a secure communication platform used by journalists and their sources. One report was about a permission check missing in a reporting feature, closed as informative. The other was about a race condition in how messages get saved when two actions happen at almost the same time, closed as not applicable after review. Working directly against open source code has been some of the most useful practice I have had so far, mainly because I can actually go back and read the eventual fix once one lands.',
  'I spent some time on a digital identity wallet project tied to a government backed ecosystem, looking at how tokens get issued and verified across the system. I sent in three reports around token validation and replay behavior. All three were closed, two as informative and one as a duplicate. This was still some of the most technically interesting work I did in these two months. The research itself taught me more than a quick successful report usually would.',
  'Two months in, the biggest shift has been in how I think about a target before I even start testing it. I used to jump straight into poking at things. Now I read the scope, the exclusions and the program history first, then spend real time mapping out how accounts, organizations and permissions relate to each other before trying anything. I have learned a lot about authorization, multi tenant systems and how different companies triage incoming reports. The open source security work I did before this is what gave me the push to start. It is also what keeps me going on the slower weeks. There is a lot more to learn from here. That is exactly what I am looking forward to over the next couple of months.',
];

export default function BugBountyArticle() {
  useEffect(() => {
    document.documentElement.classList.add('lenis');
    window.scrollTo(0, 0);
  }, []);

  const tags = ['BLOG', 'BUG BOUNTY', 'AUTHORIZATION', 'MULTI-TENANT'];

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
              How Two Months of Bug Bounty Hunting Changed How I Test
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: 8, fontWeight: 500 }}>
              Aroh Maurya
            </p>
            <p className="label-mono" style={{ marginBottom: 24, fontSize: '0.68rem' }}>
              14 DECEMBER 2026 · 6 MIN READ
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {tags.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
          </header>

          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 40 }}>
            {paras.map((p, i) =>
              i === 1 ? (
                <div key={i} style={{ borderLeft: '2px solid var(--accent)', paddingLeft: 20, margin: '28px 0', opacity: 0.85 }}>
                  <Paragraph>{p}</Paragraph>
                </div>
              ) : (
                <React.Fragment key={i}>
                  <Paragraph>{p}</Paragraph>
                  {i === 9 && (
                    <Figure
                      src="/bug-bounty-2026/report-outcomes.svg"
                      alt="Bar chart of 18 reports by outcome: 5 still open, 5 not applicable, 4 informative, 2 duplicate and 2 out of scope."
                      caption="How my reports ended up, as of 14 December 2026. No company names, on purpose."
                    />
                  )}
                  {i === 2 && (
                    <Figure
                      src="/bug-bounty-2026/authorization-test.svg"
                      alt="Diagram of two organizations with one account each. Dashed arrows ask whether one account can see, change or delete the other's data."
                      caption="The authorization question behind most of my findings."
                    />
                  )}
                </React.Fragment>
              )
            )}
          </div>
        </article>
      </motion.main>

      <Footer />
    </>
  );
}
