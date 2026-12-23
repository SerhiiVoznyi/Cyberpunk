import { pluralizer } from '@/shared/i18n/plural'

const plural = pluralizer('en')

/**
 * The artbook's phrasing in English; its shape is the type every translation must fill. Ids, routes,
 * icons, stacks and art stay in `content/`, which combines them with this text. Fake system logs and
 * corp aliases are the same in every language, so they are not here.
 */
const text = {
  profile: {
    about:
      'I treat AI as part of the architecture, not a plug-in. On a global investment platform I introduced AI-assisted delivery across the team — Claude, Cursor and GitHub Copilot — with shared conventions and human code review, improving delivery speed, code quality and engineering productivity. That work rests on a long cloud record: taking a legacy .NET monolith to microservices and then to serverless AWS, with 99.9%+ availability, up to 40% faster responses and about 30% lower infrastructure cost.',
    careerSummary:
      'Engineer, team leader and solution architect across fintech, banking and enterprise — designing and delivering scalable cloud-native systems on .NET, Node.js, AWS and Azure.',
    values:
      'I am motivated by professional growth, meaningful work and a healthy work environment. I value honesty, respect and recognition, and bring long-term commitment when these are present.',
    focus: [
      'Claude-native engineering: agent roles, project rules, skills and review loops built into the SDLC',
      'AI-assisted delivery at team scale with Claude, Cursor and GitHub Copilot',
      'Solution architecture for distributed, event-driven and serverless systems on AWS and Azure',
      'Legacy modernization — monolith to microservices to serverless — and leading the teams that do it',
    ],
    stackAreas: {
      ai: 'AI engineering',
      languages: 'Languages',
      frontEnd: 'Front end',
      data: 'Data',
      practices: 'Practices',
    },
    glance: {
      focus: 'Focus',
      focusValue: 'AI-native delivery',
      toolchain: 'Toolchain',
      cloud: 'Cloud',
      field: 'In the field',
    },
    education: {
      degree: "Master's degree",
      field:
        'Software for Automated Systems · Information Technology and Programming',
      school: 'Vinnytsia National Technical University',
      note: 'Average 97.5 — honours degree',
    },
    languages: [
      { name: 'Ukrainian', level: 'Native' },
      { name: 'Russian', level: 'C2' },
      { name: 'English', level: 'B2+' },
      { name: 'Polish', level: 'B1' },
    ],
    credentials: [
      'Certified Technical Interviewer',
      'Lead .NET (L4) assessment passed',
      'Senior .NET (L3) assessment passed',
      'AI Advocate · AI-assisted SDLC',
    ],
    talkAbout: [
      'Solution architecture',
      'AI-native engineering',
      'Claude & agents',
      'AWS · Azure',
      'Engineering leadership',
    ],
    topics:
      'Glad to exchange views on solution architecture, Claude-native engineering, cloud platforms on AWS and Azure, and engineering leadership.',
  },
  career: {
    employers: {
      lead: {
        location: 'Wrocław, Poland',
        period: 'Jan 2018 — Present',
        highlights: [
          'Promoted to Development Team Lead in Feb 2022 on a global investment platform.',
          'Passed the Lead .NET (L4) assessment; certified technical interviewer.',
        ],
      },
      banking: {
        location: 'Wrocław, Poland',
        period: 'Jan 2017 — Dec 2017',
        highlights: [
          'Senior engineer and team lead on banking reporting and trading systems.',
        ],
      },
      loans: {
        location: 'Vinnytsia, Ukraine',
        period: 'Jul 2014 — Jan 2017',
        highlights: [
          'Built microservices for a loans and payments platform with 85%+ test coverage.',
        ],
      },
    },
    /** An empty `period`, `role` or `team` is left out of the card. */
    projects: {
      'investment-platform': {
        title: 'Limited Partners platform',
        domain: 'Global investment · asset management',
        period: 'Nov 2020 — Present',
        role: 'Full-stack Engineer → Development Team Lead (Feb 2022)',
        context:
          'A cloud-native platform giving Limited Partners secure access to financial data, documents and reporting. Over six years it grew from a single web portal into a family of independent applications — Documents, Investor Opportunities and Data Rooms portals — plus an internal platform for finance and operations, including a document posting service and controlled data distribution.',
        highlights: [
          'Led the transformation from a .NET monolith to microservices, then to serverless on AWS.',
          'Designed and implemented 50+ Lambda functions and the distributed backend services around them.',
          'Designed the Data Rooms architecture for secure document sharing.',
          'Migrated the backend from .NET to Node.js / TypeScript and the database from MSSQL to PostgreSQL, including the data-migration strategy.',
          'Cut response times by up to 40% and infrastructure cost by about 30%; kept unit-test coverage above 80%.',
          'Introduced AI-assisted SDLC practices with Claude, Cursor and GitHub Copilot across the team.',
        ],
        team: '~10 · backend, frontend, QA, DevOps',
      },
      'website-builder': {
        title: 'Enterprise website builder',
        domain: 'Banking · digital publishing',
        period: 'Aug 2020 — Nov 2020',
        role: 'Frontend Developer · Key Developer',
        context:
          'An enterprise-grade drag-and-drop website builder inside the bank’s infrastructure, built on Adobe Experience Manager, letting global publishers create and manage content-driven sites.',
        highlights: [
          'Built a library of reusable React and Redux components, improving consistency and delivery speed.',
          'Established a scalable SCSS styling system following BEM.',
          'Introduced Jest unit testing to raise frontend reliability.',
          'Took part in architecture discussions and cross-team collaboration.',
        ],
        team: '',
      },
      'call-tracking': {
        title: 'Call tracking & reporting',
        domain: 'Property advertising · analytics',
        period: 'Jun 2019 — Jun 2020',
        role: 'Development Team Leader · Key Developer',
        context:
          'Call analytics for property advertisements: answered, missed and voicemail-redirected calls reported back to advertisers, with the platform integrated into an external call-tracking vendor.',
        highlights: [
          'Designed the architecture for the proof of concept and the MVP delivery plan.',
          'Led a team of ~9 engineers and coordinated cross-team work.',
          'Fully refactored the reporting engine and built new call-data reports.',
          'Added a REST service to manage, establish and retrieve phone-call data, and reworked the ad-creation flow.',
          'Delivered data-migration tools and improved legacy maintainability.',
        ],
        team: '~9 engineers',
      },
      'accounts-web': {
        title: 'Accounts management portal',
        domain: 'Property data · rental management',
        period: 'Jul 2018 — Feb 2019',
        role: 'Key Developer · Solution Architect',
        context:
          'An Angular single-page app hosted in ASP.NET Core, where the backend acts as a secure proxy to internal services so certificates never reach external users. The architecture follows CQRS.',
        highlights: [
          'Contributed to every service in the system.',
          'Owned the user-permission system over a legacy schema that could not change — modelled with DDD, a ubiquitous language and aggregate roots.',
          'Worked directly with client engineering leadership on design and negotiation.',
          'Delivered the project on schedule.',
        ],
        team: '',
      },
      'accounts-automation': {
        title: 'Automated accounts service',
        domain: 'Property data · back office',
        period: 'Apr 2018 — Jul 2018',
        role: '',
        context:
          'An ASP.NET Core microservice for creating and editing customer accounts. Complex business transactions run as Sagas over a Rebus message bus instead of two-phase commit, and a Facade with Command objects talks to legacy AS/400 databases.',
        highlights: [
          'Built key features: event handlers, services and the legacy-integration layer.',
          'Met a 90%+ unit-test coverage requirement with unit and integration suites.',
          'Analysed and documented legacy code, including UML for algorithms and processes.',
          'Ran demos and code reviews.',
        ],
        team: '',
      },
      'reporting-engine': {
        title: 'Banking reporting engine',
        domain: 'Banking · reporting & notifications',
        period: '2017',
        role: 'Senior Software Engineer · Team Lead',
        context:
          'A large, secure reporting platform of 40+ interconnected services, aggregating and processing financial data from multiple internal banking systems for business and analytics teams.',
        highlights: [
          'Led development and support of reporting components and services.',
          'Designed reporting workflows on Microsoft Workflow Foundation.',
          'Built data-processing and report-generation pipelines across internal systems.',
          'Delivered reports over FTP/FTPS, SharePoint, email and file shares.',
          'Raised reliability of legacy components through refactoring and tests.',
        ],
        team: '',
      },
      'fx-trading': {
        title: 'FX trading desktop',
        domain: 'Banking · global currency markets',
        period: '2017',
        role: 'Software Developer',
        context:
          'A desktop application for traders to create, edit and review trades on the global currency market, with layered security and separate clients for Singapore, the USA, Europe and Switzerland.',
        highlights: [
          'Rewrote legacy code, fixed defects and shipped new features in a 3-developer team.',
          'Joined design discussions and helped resolve hard technical issues.',
          'Worked with customer support and took part in customer negotiations.',
        ],
        team: '3 developers',
      },
      'learning-suite': {
        title: 'Learning suite',
        domain: 'Education · internal platform',
        period: '',
        role: 'Performance expert',
        context:
          'An ecosystem of standalone but integrated apps covering the company’s learning function: an education marketplace, training management, programme and mentoring workflows, and language assessment.',
        highlights: [
          'Optimised a critical section of the application as a performance expert.',
          'Increased database-layer throughput and cut load times for filtered pages.',
          'Refactored data access from Unit of Work / Repository to the Specification pattern.',
        ],
        team: '',
      },
      assessment: {
        title: 'Assessment management',
        domain: 'Education · internal platform',
        period: '',
        role: '',
        context:
          'A web system for running the company’s assessment process: requests, expert committees, interview sessions and feedback, with access levels by role and position.',
        highlights: [
          'Migrated synchronisation from static API calls to Apache Kafka streams.',
          'Enabled fault-tolerant, durable publish/subscribe processing of records as they occur.',
        ],
        team: '13 · dev, QA, frontend, coordination',
      },
      payments: {
        title: 'Loans & payments platform',
        domain: 'Fintech · loans and payments',
        period: 'Jul 2014 — Jan 2017',
        role: 'Backend Developer',
        context:
          'Payment-platform microservices on ASP.NET Web API with internal Node.js services for statistics and aggregation, and an AngularJS front end. Built with distributed remote teams alongside finance and risk departments.',
        highlights: [
          'Built new microservices secured with a customised IdentityServer3 and OAuth.',
          'Kept unit-test coverage at 85% minimum, above 90% on some services, with TDD, ATDD and DDD.',
          'Set up environments, wrote technical documentation and supported customer negotiations.',
        ],
        team: '10 developers',
      },
    },
    impactHeadline: '99.9%+ availability · up to 40% faster · ~30% lower cost',
    impactIntro:
      'Measured outcomes from leading the modernization of a global investment platform — a legacy .NET Framework monolith taken to microservices and then to a serverless AWS architecture on Node.js and TypeScript.',
    impact: {
      availability: {
        label: 'Availability',
        detail: 'Blue-green deployments and data replication.',
      },
      response: {
        label: 'Response time',
        detail: 'From ~800 ms to ~300 ms through caching and CQRS.',
      },
      cost: {
        label: 'Lower infra cost',
        detail: 'Moving always-on compute to serverless.',
      },
      lambdas: {
        label: 'Lambda functions',
        detail: 'Designed and shipped across distributed services.',
      },
      coverage: {
        label: 'Test coverage',
        detail: 'Unit-test bar held through every migration.',
      },
      team: {
        label: 'Engineers led',
        detail: 'Backend, frontend, QA and DevOps in one team.',
      },
    },
    impactRecord: [
      {
        title: 'Architecture & modernization',
        items: [
          'Grew a single web portal into a platform of independent, purpose-built applications over six years.',
          'Migrated MSSQL to PostgreSQL and the backend from .NET to Node.js / TypeScript, including the data-migration strategy.',
          'Designed the Data Rooms architecture for secure document sharing.',
        ],
      },
      {
        title: 'AI-native delivery',
        items: [
          'Introduced AI-assisted SDLC practices — Claude, Cursor, GitHub Copilot — improving delivery speed, code quality and productivity.',
          'Recognised internally as an AI Advocate.',
        ],
      },
      {
        title: 'Leadership & quality',
        items: [
          'Leading engineering teams since 2017; development team lead on the investment platform since Feb 2022.',
          'Certified technical interviewer; passed the Lead .NET (L4) and Senior .NET (L3) assessments.',
          'Held 85–90%+ unit-test coverage on regulated fintech and banking systems.',
        ],
      },
    ],
  },
  spreads: {
    map: {
      label: 'Map',
      teaser: 'Every chapter of the file, one jump away.',
      place: 'You are here',
    },
    profile: {
      label: 'Profile',
      teaser: 'Who is behind the visor.',
      place: 'Identity core',
    },
    contact: { label: 'Contact', teaser: 'Open a channel.', place: 'Open channel' },
    experience: {
      label: 'Experience',
      teaser: 'What I build, and the stack I build it with.',
      place: 'Combat record',
    },
    applications: {
      label: 'Applications',
      teaser: 'Software I designed, built and shipped.',
      place: 'Software foundry',
    },
    games: {
      label: 'Games',
      teaser: 'Small games you can play right here.',
      place: 'Braindance arcade',
    },
    journal: {
      label: 'Archive',
      teaser: 'Field notes on architecture, cloud and leadership.',
      place: 'Memory shards',
    },
  },
  board: {
    kind: { root: 'Root', chapter: 'Chapter', entry: 'Entry' },
    filed: (date: string) => `Filed ${date}`,
    iced: 'ICE protected',
    resetHint: {
      idle: 'Press to start over',
      armed: 'Press again to clear progress',
      cleared: 'Progress cleared',
    },
    socket: 'Socket',
    exit: 'Exit',
    trap: {
      label: 'Unregistered node',
      teaser: 'Traffic is moving through a socket that is on no map.',
    },
    jack: {
      label: 'Jack out to the main site',
      name: 'Jack out',
      place: 'Main site',
      teaser: 'Unplug from the artbook and return to the standard site.',
    },
  },
  chrome: {
    unmapped: 'Unmapped',
    signalLost: 'Signal lost',
    signalLostAnnouncement: 'Signal lost: this spread does not exist',
    mainSite: 'Main site',
    wordmark: (name: string) => `${name}, back to the map`,
    chapter: 'Chapter',
    navigation: 'Navigation',
    openNavigation: 'Open navigation',
    closeNavigation: 'Close navigation',
    language: 'Language',
    siteMap: 'Website map',
    skip: 'Skip to spread',
    backToMap: 'Back to map',
    newTab: '(opens in a new tab)',
    /** Between a number and its total: "03 of 07". */
    of: 'of',
    pagination: 'Spread pagination',
    previousSpread: 'Previous spread',
    nextSpread: 'Next spread',
    spread: 'Spread',
    entry: 'Entry',
    announceSpread: (index: number, total: number, label: string) =>
      `Spread ${index} of ${total}: ${label}`,
    announceEntry: (position: number, total: number, title: string) =>
      ` entry ${position} of ${total}: ${title}`,
    twoPage: 'Two-page spread view',
    reduceEffects: 'Reduce visual effects',
    zoom: 'Zoom',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    soundtrack: 'Soundtrack',
    soundtrackOffline: 'Soundtrack offline',
    previousTrack: 'Previous track',
    nextTrack: 'Next track',
    play: 'Play soundtrack',
    pause: 'Pause soundtrack',
    mute: 'Mute soundtrack',
    bringSheet: (number: string, title: string) =>
      `Bring sheet ${number}, ${title}, to the front`,
    reset: {
      label: 'Start over: clear reading progress',
      /** Announced as the control arms and clears; its label stays constant. */
      status: {
        idle: '',
        armed: 'Press again to clear your reading progress.',
        cleared: 'Reading progress cleared.',
      },
      /** The drawer list's visible hint. */
      listHint: { idle: 'Start over', armed: 'Press again', cleared: 'Cleared' },
    },
  },
  disclaimer: {
    label: 'Disclaimer',
    close: 'Close disclaimer',
    kicker: 'Transmission // Credits',
    title: ['Inspired by', 'Night City'],
    paragraphs: [
      "This is a personal, non-commercial fan tribute inspired by CD PROJEKT RED's Cyberpunk 2077. Their world-building, art direction and storytelling are amazing, and they set the bar for this site's visual language.",
      'This site is not affiliated with, endorsed or sponsored by CD PROJEKT. Cyberpunk 2077, CD PROJEKT RED and related marks belong to CD PROJEKT S.A. Soundtrack tracks are licensed music that belongs to their respective owners.',
    ],
  },
  nda: {
    notice:
      'Due to security reasons and non-disclosure agreements, all real company names were replaced with Cyberpunk 2077 corporations. The rest of the information is real.',
    footnote: 'Real company names replaced under NDA',
    hidden: '(real name replaced under NDA)',
  },
  breach: {
    status: {
      solved: 'Sequence landed. Access granted.',
      timeout: 'Time ran out. The ICE held.',
      buffer: 'Buffer full without the sequence. The ICE held.',
      ready: (seconds: number) =>
        `Pick a code in the top row. The ${seconds} second clock starts on your first pick.`,
      running: (filled: number, buffer: number, codes: string, line: string) =>
        `Buffer ${filled} of ${buffer}: ${codes}. Next, a code in ${line}.`,
      hurry: (seconds: number) => ` ${seconds} seconds left.`,
    },
    /** The line the next pick must come from, as `running` names it. */
    line: { row: (line: number) => `row ${line}`, col: (line: number) => `column ${line}` },
    matrix: 'Code matrix',
    sequence: 'Sequence',
    sequenceList: 'Sequence to land',
    buffer: 'Buffer',
    bufferList: (filled: number, buffer: number) =>
      `Buffer, ${filled} of ${buffer} filled`,
    timer: 'Breach time',
    /** Seconds, after the clock's number. */
    seconds: 's',
    retry: 'Retry',
    retryNote: '// new matrix',
    playAgain: 'Play again',
    regen: 'New matrix',
    granted: 'Access granted',
    landed: ', landed',
    next: ', next to land',
    highlight: ', highlight it in the matrix',
    cellState: { picked: ', picked', highlighted: ', highlighted' },
    cell: (row: number, col: number, code: string) =>
      `Row ${row}, column ${col}, code ${code}`,
    rules: [
      'Your first pick comes from the top row. The sequence rarely starts there, so spend the buffer’s spare slots lining it up.',
      'Each pick switches direction: after a row, pick from the column through that code, then from the row through the next one, and so on.',
      'Picking the same code twice in a row takes no buffer slot, so a repeat lets you turn without spending one.',
      'Land the whole sequence, in order and in one unbroken run, before the buffer fills or the clock runs out.',
    ],
    /** The game's Intrusion Countermeasures; its translations have their own acronym. */
    ice: 'ICE',
    title: 'Breach',
    protocol: 'Breach protocol',
    sheetsLabel: 'Breach sheets',
    protocolTeaser: 'Land the sequence to get in',
    manual: 'How it works',
    manualTeaser: 'Rows, columns, buffer',
    caption: 'ICE wall // restricted',
    entryTarget: 'Journal entry',
    unknownTarget: 'Restricted file',
    unknown: 'Unknown',
    gateLead: 'This route sits behind ICE. Land the sequence in the buffer to open it.',
    gateHint:
      'Press a sequence code to light its twins in the matrix and plan a route before the clock starts. The clock starts on your first pick. New matrix rolls a fresh one at any time, and Retry does the same if the ICE holds.',
    playLead:
      'Land the target sequence in the buffer before it fills or the clock runs out.',
    playHint:
      'Press a sequence code to light its twins in the matrix and plan a route before the clock starts. New matrix rolls a fresh one at any time.',
  },
  netwatch: {
    announcement: 'Netwatch protected zone: access attempt logged',
    weSeeYou: 'we see you',
    kicker: 'protected zone · access attempt logged',
    title: ['Secure', 'zone'],
    /** Around the emphasised words. */
    detail: {
      before: 'You are attempting to bridge a ',
      strong: 'Netwatch secure zone',
      after:
        '. This sector borders the Blackwall. Your connection has been fingerprinted and the trace below has been filed with NetSec.',
    },
    warning: 'Proceeding breaches the wall. Netwatch will not be able to pull you back.',
    returnToMap: 'Return to map',
    proceed: 'Proceed',
    clientTrace: 'Client trace',
    recording: 'Recording',
    agent: {
      name: 'Agent Ilsa Varga',
      label: 'Netwatch agent',
      incoming: 'Incoming transmission',
      last: 'Last transmission',
      encrypted: 'Encrypted',
      badge: 'Badge',
      division: 'Division',
      clearance: 'Clearance',
      station: 'Station',
      stationValue: 'Night City field office',
      live: 'Live · watching your session',
      lost: 'Signal lost · node abandoned',
      warning:
        'Netrunner, this is Netwatch. You are one jack away from a quarantined sector. Whatever lives behind that wall has been waiting for someone exactly like you. Step back to the map and this never happened.',
      farewell:
        'Netrunner, Netwatch has lost this node. Whatever is on your screen now is not us. Clear your data and get o—',
    },
    client: {
      trace: 'Trace',
      logged: 'Logged',
      address: 'IP address',
      tracing: 'Tracing…',
      unresolved: 'UNRESOLVED',
      browser: 'Browser',
      userAgent: 'User agent',
      platform: 'Platform',
      mobile: 'mobile',
      hardware: 'Hardware',
      cores: (count: number) => `${count} cores`,
      memory: (gigabytes: number) => `${gigabytes} GB RAM`,
      languages: 'Languages',
      timeZone: 'Time zone',
      screen: 'Screen',
      viewport: 'Viewport',
      uplink: 'Uplink',
      online: 'Online',
      offline: 'Offline',
      motion: 'Motion',
      motionReduced: 'Reduced',
      motionFull: 'Full',
      referrer: 'Referrer',
      direct: 'Direct',
    },
    lockdown: {
      pageTitle: 'Connection severed — Blackwall',
      kicker: 'ICE failure · Blackwall protocol',
      title: ['Connection', 'severed'],
      lead: 'You crossed the wall. Netwatch sealed this node behind the Blackwall, and something on the other side took your screen. This node is lost for good.',
      escape: {
        before: 'Go back to leave this node. Only ',
        strong: 'clearing this site’s application data',
        after: ' in your browser settings will reopen it.',
      },
      log: 'System log',
      targetLock: 'Target lock',
      tracing: 'tracing',
      breachAlert: '!! Blackwall breach !!',
      takeover: 'Client display takeover',
      popups: {
        breach: {
          body: 'Blackwall breach confirmed. This node will now allocate against your client memory until the heap is exhausted. Reloading will not stop it. There is no Abort.',
          buttons: ['Proceed', 'Abort'],
        },
        browser: {
          title: 'Warning',
          body: 'This page is slowing down your browser. You can wait for it to become responsive or exit the page.',
          buttons: ['Wait', 'Exit page'],
        },
        lowmem: {
          title: 'System — Low memory',
          body: 'Your system is running low on memory. Save your work and close applications to continue.',
          buttons: ['Close programs', 'Ignore'],
        },
        alloc: {
          body: 'heap.grow() :: reserving every page I can reach. thank you for the headroom.',
          buttons: ['OK'],
        },
      },
      whispers: {
        hello: (platform: string) => `Hello, ${platform} user.`,
        time: (time: string, zone: string) =>
          `${time} in ${zone}. Late to be wandering, netrunner.`,
        screen: (screen: string) => `${screen}. Nice screen. I can see all of it.`,
        address: (ip: string) => `${ip}. I know where you are.`,
        languages: (languages: string) => `You speak ${languages}. I speak everything.`,
        cores: (cores: number) => `${cores} cores. Enough to keep me warm.`,
        closing: [
          'Netwatch cannot hear you here.',
          'Do not reload. I like it here.',
          'The wall was never for you. It was for me.',
          'Stay a while.',
        ],
      },
    },
  },
  labels: {
    status: 'Status',
    role: 'Role',
    base: 'Base',
    company: 'Company',
    discipline: 'Discipline',
    experience: 'Experience',
    stack: 'Stack',
    timeZone: 'Time zone',
    handle: 'Handle',
    languages: 'Languages',
    credentials: 'Credentials',
    client: 'Client',
    team: 'Team',
    tags: 'Tags',
    topics: 'Topics',
  },
  map: {
    nightFile: 'Night file',
    sheetsLabel: 'Chapter briefings',
    spread: (number: string) => `Spread ${number}`,
    enter: (chapter: string) => `Enter ${chapter}`,
    proposal: 'If you have something to propose, I am happy to discuss it.',
    /** Between the role and the company on the Experience briefing. */
    at: 'at',
  },
  profilePage: {
    title: 'Profile',
    sheetsLabel: 'Profile sheets',
    subject: 'Subject',
    subjectFile: 'Subject file',
    focusHeading: 'What I focus on',
    sheets: {
      summary: 'Summary',
      role: 'Role',
      education: 'Education',
      educationTeaser: (degree: string) => `${degree} · languages · credentials`,
    },
  },
  experiencePage: {
    title: 'Experience',
    sheetsLabel: 'Experience sheets',
    kicker: (years: string) => `Experience // ${years} in the field`,
    caption: 'Plate // Where the systems live',
    previously: (roles: string) => `Previously ${roles}`,
    origin: (years: string) => `${years} in fintech, banking and enterprise`,
    sheets: {
      career: 'Career',
      projects: 'Projects',
      projectsTeaser: (count: number) =>
        `${count} client projects · fintech, banking, property`,
      impact: 'Impact',
      stack: 'Stack',
    },
  },
  contactPage: {
    title: 'Contact',
    sheetsLabel: 'Contact sheets',
    kicker: 'Contact // open a channel',
    openChannel: 'Open a channel',
    relay: 'Open relay',
    email: 'Email',
    sheets: {
      channels: 'Channels',
      signal: 'Signal',
      signalTeaser: 'Status, base, time zone, languages',
    },
  },
  journal: {
    title: 'Journal',
    sheetsLabel: 'Journal sheets',
    sheets: {
      index: 'Index',
      indexTeaser: 'Search every entry, newest first',
      frequencies: 'Frequencies',
      frequenciesTeaser: 'Filter the index by tag',
      archive: 'Archive',
      archiveTeaser: 'Browse by year and month',
    },
    plates: (count: string, total: number) =>
      `${count} ${plural(total, { one: 'plate', other: 'plates' })}`,
    filed: (count: string) => `${count} filed`,
    kickerTopics: 'architecture · cloud · leadership',
    latest: (count: string, total: number) =>
      `${count} ${plural(total, { one: 'entry', other: 'entries' })} filed. Latest:`,
    loadError:
      'Signal lost while loading the journal. Check the connection and try again.',
    noMatch: 'No entries match that search.',
    noneOnFrequency: 'No entries on this frequency yet.',
    search: 'Search the journal',
    searchHint: 'Title or tag, e.g. serverless',
    clear: 'Clear',
    pages: 'Index pages',
    firstPage: 'First page',
    previousPage: 'Previous page',
    nextPage: 'Next page',
    lastPage: 'Last page',
    page: 'Page',
    goTo: 'Go to',
    noFrequency: 'No frequency matches.',
    tune: (count: string) => `Tune the index to a single frequency. ${count} on file.`,
    findFrequency: 'Find a frequency',
    frequencyHint: 'e.g. aws',
    scanning: 'Scanning frequencies…',
    all: 'All',
    more: (count: string) => `Show ${count} more`,
    nothingFiled: 'Nothing filed yet.',
    loadingMonth: (month: string) => `Loading ${month}…`,
  },
  article: {
    sheetsLabel: 'Article sheets',
    sheets: {
      entry: 'Entry',
      metadata: 'Metadata',
      metadataTeaser: 'Filed, read time, frequencies',
      related: 'Related',
      relatedTeaser: 'More journal entries',
    },
    kicker: 'Journal entry',
    decrypting: 'decrypting shard',
    loading: 'Loading entry',
    untranslated: 'No translation filed yet. Original English transmission below.',
    filed: 'Filed',
    readTime: 'Read time',
    minutes: (minutes: number) => `${minutes} min`,
    readingTime: (minutes: number) => `${minutes} min read`,
    plate: 'Plate',
    plateCard: (number: string) => `PLATE ${number}`,
    noRelated: 'No related entries yet.',
    readMode: 'Read mode',
    readModeLabel: (title: string) => `Read “${title}” in read mode (opens in a new tab)`,
    artbookView: 'Artbook view',
    more: 'More entries',
    newer: 'Newer entry',
    older: 'Older entry',
    missingTitle: 'Entry not found',
    missingKicker: 'Error 404 // entry not found',
    missingText:
      'Nothing is filed under this entry. It may have moved, or the link was mistyped.',
    openJournal: 'Open the journal',
  },
  signalLost: {
    kicker: 'Error 404 // spread not found',
    title: ['Signal', 'lost'],
    before: 'Nothing is filed at ',
    after: '. The page may have moved, or the link was mistyped.',
  },
  collections: {
    sheetsLabel: (title: string) => `${title} sheets`,
    latest: (count: string) => `${count} filed. Latest:`,
    loading: 'loading',
    booting: 'Booting the run…',
    blackwall: {
      sheets: {
        index: { title: 'Daemons', teaser: 'Every daemon, newest first' },
        about: { title: 'Protocol', teaser: 'What runs behind the wall' },
        play: { title: 'Run', teaser: 'Execute the daemon' },
        overview: { title: 'Readme', teaser: 'What it does' },
        details: { title: 'Signature', teaser: 'State, RAM, stack, links' },
      },
      /** How the Blackwall names a status: Live installs, Beta uploads, Archived sleeps. */
      states: { live: 'Installed', beta: 'Uploading', archived: 'Dormant' },
      ram: (cost: number, slots: number) => `RAM cost ${cost} of ${slots}`,
      daemon: 'Daemon',
      state: 'State',
      compiled: 'Compiled',
      runtime: 'Runtime',
      download: 'Download',
      execute: 'Execute',
    },
    arcade: {
      sheets: {
        index: { title: 'Select game', teaser: 'Press start' },
        about: { title: 'Attract mode', teaser: 'What is in the cabinet' },
        play: { title: 'Play', teaser: 'Press start' },
        overview: { title: 'Instructions', teaser: 'How to play' },
        details: { title: 'Cartridge', teaser: 'Status, release, links' },
      },
      genre: 'Genre',
      released: 'Released',
      hiScore: 'Hi-score',
      pressStart: 'Press start',
      slot: (number: string) => `Slot ${number}`,
      insertCartridge: 'Insert cartridge',
      comingSoon: 'Coming soon',
      comingSoonText:
        'The next game is still in the workshop. Check back for a new cartridge.',
      howToPlay: 'How to play',
      cartridge: 'Cartridge',
      release: 'Release',
      builtWith: 'Built with',
      continue: 'Continue?',
      insertCoin: 'Insert coin',
    },
    statuses: {
      live: 'Live',
      beta: 'Beta',
      archived: 'Archived',
      playable: 'Playable',
    },
  },
  applications: {
    count: (count: number) =>
      `${count} ${plural(count, { one: 'daemon', other: 'daemons' })}`,
    kicker: 'Blackwall // daemon registry',
    about: [
      'Behind the Blackwall every application I built runs as a daemon: designed, written and shipped end to end, outside the day job.',
      'Open a daemon to read its readme, its signature and the stack it runs on, then execute it from its links.',
    ],
    empty: 'No daemons uploaded yet.',
    videoDownloader: {
      summary:
        'A Chrome extension with a small local helper that downloads video and audio from YouTube and 1,800+ other sites in the quality you choose. Everything runs on your own PC.',
      tags: ['chrome extension', 'windows', 'personal use'],
      sections: [
        {
          title: 'What it does',
          paragraphs: [
            'The extension shows the quality picker; a Python helper on your PC runs yt-dlp and FFmpeg to do the download. It works on YouTube, Vimeo, X, Reddit, TikTok, Twitch, Dailymotion, news sites and every other site yt-dlp supports. When a site is not supported directly, it lists the video streams the page loaded and you pick one.',
            'Start a download from the Download button under every YouTube video and Short, the Download pill that appears when you hover a video on any other site, "Download video" in the right-click menu, or the toolbar popup, which also accepts a pasted link.',
            'Choose Video + Audio, Video only or Audio only, then the exact video quality (resolution, frame rate, codec, HDR, size) and audio quality. Save video as MP4, MKV or WebM, and audio as MP3, M4A, Opus, WAV or the original.',
          ],
        },
        {
          title: 'Features',
          paragraphs: [
            'Quick presets for best quality, 1080p, 720p and MP3. Embed the thumbnail, metadata, chapters and subtitles, or download only part of a video.',
            'A queue runs several downloads at once with live progress, speed and time left, plus Cancel and Retry, and keeps running after the popup closes. History keeps the last 50 downloads with Open, Show in folder and Download again.',
            'Settings cover the download folder, file name template, default quality, theme, page buttons, right-click menu, excluded sites, notifications and a cookies file for sites that need sign-in. A health check shows whether Python, yt-dlp, FFmpeg and Deno are installed and updates yt-dlp with one click.',
          ],
        },
        {
          title: 'Install',
          paragraphs: [
            '1. Download the archive and unzip it somewhere it can stay. The browser loads the extension from that folder every time it starts.',
            '2. Open PowerShell in the unzipped Video-Downloader folder and run: powershell -ExecutionPolicy Bypass -File host\\install.ps1 -InstallTools. This installs any missing tools with winget and registers the helper with Chrome, Brave and Edge.',
            '3. Open chrome://extensions (edge://extensions in Edge), turn on Developer mode, click Load unpacked and select the extension folder inside Video-Downloader, the one that contains manifest.json.',
            '4. Pin the toolbar icon from the Extensions menu. It shows download progress and opens the popup.',
            '5. The Settings page opens after installing. Under Health check every tool should show a green dot; if one is missing, install it, restart the browser and click Check again.',
          ],
        },
        {
          title: 'Requirements',
          paragraphs: [
            'Windows with Google Chrome, Microsoft Edge or Brave. The install script fetches Python, yt-dlp, FFmpeg and Deno if they are missing.',
            'If you move the folder, load the extension again from the new place and run host\\install.ps1 again. To uninstall, run host\\uninstall.ps1 and remove the extension; downloaded files are not touched.',
          ],
        },
        {
          title: 'Fair use',
          paragraphs: [
            "For personal use only. Respect creators' rights and each site's terms. DRM-protected services such as Netflix, Disney+, Prime Video and Spotify cannot be downloaded.",
          ],
        },
      ],
    },
  },
  games: {
    count: (count: number) =>
      `${count} ${plural(count, { one: 'cartridge', other: 'cartridges' })}`,
    kicker: 'Insert coin // free play forever',
    about: [
      'Small games built for this site. Every cabinet runs right here in the browser: no install, no account, no quarters, and nobody yelling that it is their turn.',
      'Pick a cartridge, blow on it twice for luck, then press start on its Play screen. High scores are entirely on the honour system.',
    ],
    empty: 'No cartridges loaded yet. The arcade owner is still untangling the cables.',
    breachProtocol: {
      title: 'Breach Protocol',
      summary:
        'The code matrix that guards the locked chapters, as a free-play game: land the sequence in the buffer before the clock runs out.',
      tags: ['puzzle', 'cyberpunk', 'browser'],
      facts: {
        players: 'Players',
        run: 'Run',
        runValue: (seconds: number) => `${seconds} s`,
        difficulty: 'Difficulty',
        difficultyValue: 'Medium',
        controls: 'Controls',
        controlsValue: 'Mouse · touch · keys',
      },
      source: 'Source on GitHub',
      sections: [
        {
          title: 'The run',
          paragraphs: [
            'Every matrix is generated from a seed with a solution planted in it. Pick codes row by row and column by column so the buffer ends with the target sequence.',
            'Playing here unlocks nothing: the chapters behind ICE keep their own riddle.',
          ],
        },
      ],
    },
  },
}

export type ArtbookMessages = typeof text

export default text
