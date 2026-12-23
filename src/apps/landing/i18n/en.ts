import { pluralizer } from '@/shared/i18n/plural'

const plural = pluralizer('en')

/**
 * Landing phrasing in English; its shape is the type every translation must fill. Facts come from
 * `src/shared/`, and ids, icons and art from `content/`, which combines them with this text.
 */
const text = {
  common: {
    /** Screen-reader note after a link that opens a new tab. */
    newTab: '(opens in a new tab)',
    /** The accessible name of a post's tag list. */
    tags: 'Tags',
    homeLink: (name: string) => `${name}, home`,
    edition: 'Open the Cyberpunk edition',
    readingTime: (minutes: number) => `${minutes} min read`,
  },
  home: {
    metaTitle: 'AI transformation',
    metaDescription:
      'Serhii Voznyi helps businesses with AI transformation: AI adoption strategy, AI-ready architecture on AWS and Azure, and AI-assisted engineering teams.',
    nav: { work: 'Work', services: 'Services', approach: 'Approach', contact: 'Contact' },
    header: {
      motto: 'analyze · design · deliver',
      navLabel: 'Main',
      menuOpen: 'Open menu',
      menuTitle: 'Menu',
      menuClose: 'Close menu',
      menuNavLabel: 'Site',
      blog: 'Blog',
    },
    contact: { label: 'Start a conversation', telegram: 'Message on Telegram' },
    hero: {
      title: { accent: 'AI', rest: 'Champion' },
      tagline: { before: 'Driving impactful solutions with ', accent: 'AI', after: '' },
      action: 'See my approach',
      pillars: {
        strategist: {
          title: 'AI strategist',
          body: 'Turning vision into intelligent solutions',
        },
        innovator: {
          title: 'Innovator',
          body: 'Solving complex problems with AI ingenuity',
        },
        enabler: { title: 'Enabler', body: 'Empowering teams and driving adoption' },
        results: { title: 'Results driven', body: 'Delivering measurable business impact' },
      },
      motto: {
        before: 'Responsible ',
        accent: 'AI',
        after:
          ', delivered: a clear strategy, a platform that holds, and teams that use it well.',
      },
      factsLabel: 'At a glance',
      facts: {
        experience: 'Experience',
        cloud: 'Cloud',
        toolchain: 'AI toolchain',
        toolchainHeadline: 'Claude-native',
        credentials: 'Credentials',
        credentialsHeadline: 'Certified architect',
      },
    },
    proof: {
      kicker: 'Track record',
      title: 'Architecture and leadership, measured in production',
    },
    services: {
      kicker: 'How I help',
      title: 'Senior guidance where AI transformations stall',
      intro:
        'I work with your leadership and engineering teams, around the systems you already run. Most engagements start in one of three places; choose one to see why it matters and what your business gets.',
      labels: {
        cause: 'Why it is like this',
        importance: 'Why it is important',
        value: 'What value it brings to your business',
        points: 'What you get',
      },
      items: {
        strategy: {
          title: 'AI strategy and roadmap',
          teaser: 'Decide where AI pays off first',
          body: 'I assess where AI pays off in your delivery and operations, name the risks early, and turn the findings into a sequenced roadmap your teams can own.',
          cause:
            'AI usually arrives as scattered pilots: each team tries a tool on its own, with no shared view of value, cost or risk. The demos impress, but nobody owns the path from experiment to production, so they stall there.',
          importance:
            'Without a sequenced plan, budget follows the loudest idea instead of the most valuable one, and risk and compliance questions surface late, when they are expensive to answer. In regulated industries, that is often where AI initiatives stop.',
          value:
            'Investment goes where AI pays back first, every initiative has an owner and a measure of success, and risk is handled up front, so pilots become production systems instead of slide decks.',
          points: [
            'Opportunity and readiness assessment',
            'Prioritized, costed roadmap with clear owners',
            'Governance and human-review guardrails',
          ],
        },
        architecture: {
          title: 'AI-ready architecture',
          teaser: 'A platform AI workloads can rely on',
          body: 'I design AWS and Azure platforms that AI workloads can rely on, and plan a step-by-step modernization of the legacy systems standing in the way.',
          cause:
            'AI features need clean data, reliable APIs and room to scale, but many businesses run on monoliths and legacy databases that were never built for that. The model is rarely the bottleneck; the platform underneath it is.',
          importance:
            'Bolting AI onto a fragile platform multiplies outages, latency and cloud spend. Every new use case becomes a one-off integration, and the legacy system ends up setting the pace for the whole business.',
          value:
            'New AI use cases build on the platform instead of starting from scratch, the platform stays available and secure as load grows, and modernization happens step by step while the business keeps running.',
          points: [
            'Distributed, event-driven and serverless target architecture',
            'Phased path from monolith to microservices to serverless',
            'Availability, cost and security designed in',
          ],
        },
        enablement: {
          title: 'AI-assisted engineering',
          teaser: 'One AI workflow across your teams',
          body: 'I make Claude, Cursor and GitHub Copilot part of how your teams build software, with shared conventions and human review in place of ad-hoc prompting.',
          cause:
            'Teams adopt Claude, Cursor or GitHub Copilot one developer at a time. Everyone prompts differently, quality varies from one pull request to the next, and reviewers cannot tell what the AI wrote or how it was checked.',
          importance:
            'Ad-hoc use brings new quality and security risks, and the speed-up stays with a few enthusiasts instead of the whole team. What leaders cannot see, they cannot measure or scale.',
          value:
            'The whole team ships with the same AI workflow, quality stays predictable in review, and leaders can see where AI helps and where people stay in the loop.',
          points: [
            'Agent roles, project rules and skills',
            'Human review loops built into the SDLC',
            'Rollout and coaching across teams',
          ],
        },
      },
    },
    work: {
      kicker: 'Selected work',
      title: 'Platforms I architected, modernized and led',
      intro:
        'Architecture, modernization and the teams that deliver it, in fintech, banking and beyond. Client names stay under NDA; the work and the results are real.',
      featured: 'Featured case study',
      focus: 'What I led',
      stack: 'Stack',
      team: 'Team',
    },
    approach: {
      kicker: 'Approach',
      title: 'From first assessment to AI at scale',
      intro:
        'Every engagement follows the same four steps, sized to your business. Each one ends with something concrete in your hands, so the next decision rests on evidence rather than slides.',
      outcomeLabel: 'You leave with',
      steps: {
        assess: {
          title: 'Assess',
          body: 'Map your goals, systems, data and teams, and find the AI opportunities worth funding and the risks worth naming.',
          outcome: 'A prioritized view of opportunities, risks and readiness.',
        },
        design: {
          title: 'Design',
          body: 'Shape the target architecture, delivery model and guardrails, and agree how success will be measured.',
          outcome: 'A target architecture and roadmap with agreed measures of success.',
        },
        enable: {
          title: 'Enable',
          body: 'Build the first slice with your team, set up AI-assisted workflows, and hand over the conventions that make them stick.',
          outcome: 'A working first slice and a team that owns the workflow.',
        },
        scale: {
          title: 'Scale',
          body: 'Extend what works across teams and platforms, track the outcomes, and keep people in the review loop.',
          outcome: 'Proven practices your teams can extend on their own.',
        },
      },
    },
    writing: { kicker: 'Writing' },
    contactBand: {
      kicker: 'Contact',
      title: 'Let’s talk about your AI transformation',
      statement:
        'Alongside my current role, I take on a small number of AI transformation engagements at a time.',
      invitation:
        'Planning AI adoption, modernizing a platform for AI, or scaling AI-assisted engineering across teams? Send a short outline of your context, and we can discuss where to start.',
      emailLead: 'Or write directly to',
    },
    backToTop: 'Back to top',
    footer: {
      tagline: 'I help businesses take AI from pilot to production.',
      exploreLabel: 'Explore',
      connectLabel: 'Connect',
      work: 'Selected work',
      emailLabel: 'Email',
      copy: {
        label: 'Copy email address',
        done: 'Email address copied',
        failed: 'Could not copy automatically. The address is selected.',
      },
      edition: {
        lead: 'Prefer something louder?',
        body: 'Same engineer, same work, retold as a Cyberpunk 2077 comic artbook.',
      },
    },
  },
  blog: {
    title: 'Blog',
    kicker: 'Blog',
    heading: 'Field notes on AI, architecture and delivery',
    intro: (experience: string) =>
      `Practical lessons from ${experience} of building and running production systems: adopting AI in engineering teams, designing resilient platforms on AWS and Azure, and the human side of software delivery.`,
    description:
      'Serhii Voznyi on AI adoption in engineering teams, resilient cloud architecture, incident analysis and the human side of software delivery.',
    /** The row's visual cue; the title link already names the article for assistive tech. */
    read: 'Read article',
    status: (shown: number, total: number) =>
      `Showing ${shown} of ${total} ${plural(total, { one: 'article', other: 'articles' })}`,
    loadMore: 'Load more articles',
    empty: 'No articles yet.',
    emptyTag: 'No articles carry this tag yet.',
    showAll: 'Show all articles',
    error: 'The articles could not be loaded. Check your connection and try again.',
    retry: 'Try again',
    latest: { title: 'Latest writing', all: 'All posts' },
    edition: 'Read in the Cyberpunk edition',
    filter: {
      label: 'Filter by tag',
      all: 'All',
      count: (count: number) => plural(count, { one: 'post', other: 'posts' }),
    },
  },
  post: {
    pagerLabel: 'More posts',
    newer: 'Newer post',
    older: 'Older post',
    related: 'Related posts',
    loading: 'Loading post',
    error: 'This post could not be loaded. Check your connection and try again.',
    /** Shown above an article that has no translation yet; English never needs it. */
    untranslated: 'This article is not translated yet, so here is the original in English.',
    missing: {
      title: 'Post not found',
      text: 'There is no post at this address. It may have moved, or the link was mistyped.',
    },
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has moved.',
    home: 'Back to the home page',
    blog: 'Read the blog',
  },
  appearance: {
    /** The header button's accessible name, with the visible theme name in it. */
    buttonLabel: (theme: string) => `Language and appearance, current theme: ${theme}`,
    title: 'Language and appearance',
    close: 'Close language and appearance settings',
    language: 'Language',
    intro: 'Choose how the site looks. A preset is remembered on this device.',
    legend: 'Theme',
    themes: {
      system: {
        label: 'System',
        short: 'System',
        description: 'Follows your device: light or dark.',
      },
      light: {
        label: 'Light',
        short: 'Light',
        description: 'Slate and trust blue on a bright page.',
      },
      dark: {
        label: 'Dark',
        short: 'Dark',
        description: 'Navy and sky blue for low light.',
      },
      cyberpunk: {
        label: 'Cyberpunk 2077',
        short: 'Cyberpunk',
        description: 'Night City black, signal yellow and cyan.',
      },
      custom: {
        label: 'Custom',
        short: 'Custom',
        description: 'Pick your own three colours.',
      },
    },
    custom: {
      legend: 'Your colours',
      roles: {
        background: { label: 'Background', hint: 'The page' },
        primary: { label: 'Primary', hint: 'Buttons and links' },
        accent: { label: 'Accent', hint: 'Highlights and bands' },
      },
      session: 'Custom colours are kept for this browser session only.',
      reset: 'Reset custom colours',
    },
    adjustments: {
      text: 'Text was set to pure white or black to stay readable on this background.',
      primary: 'Primary was adjusted so buttons and links stay readable.',
      accent: 'Accent was adjusted so highlights stay readable on the bands.',
    },
    display: {
      legend: 'Text and layout',
      intro: 'Works with every theme and is remembered on this device.',
      reset: 'Reset text and layout',
      themeDefault: 'Theme default',
      systemFont: 'System font',
      size: {
        legend: 'Text size',
        options: { sm: 'Small', md: 'Default', lg: 'Large', xl: 'Extra large' },
      },
      heading: 'Heading font',
      body: 'Body font',
      leading: {
        legend: 'Line spacing',
        options: { compact: 'Compact', normal: 'Default', relaxed: 'Relaxed' },
      },
      corners: {
        legend: 'Corners',
        options: {
          theme: 'Theme default',
          rounded: 'Rounded',
          soft: 'Soft',
          sharp: 'Sharp',
        },
      },
      motion: {
        legend: 'Motion',
        options: { system: 'Follow my device', reduce: 'Reduce motion' },
      },
    },
    hint: {
      title: 'Make it yours.',
      body: 'Try Cyberpunk 2077, other fonts or a bigger text size.',
      action: 'Try it',
      dismiss: 'Dismiss',
    },
  },
}

export type LandingMessages = typeof text

export default text
