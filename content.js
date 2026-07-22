/* The moat8 AI Maturity Index: content file.
   Everything the respondent reads lives here. Edit wording freely.
   Rules: keep exactly 4 options per scored question, ordered lowest to highest maturity.
   The scoring module maps option position (0,1,2,3) to points. Do not reorder options.
   Reference copy: docs/questions.md. Keep both in sync. */

window.INDEX_CONTENT = {

  meta: {
    productName: "The moat8 AI Maturity Index",
    version: "v1",
    bookingUrl: "https://calendly.com/moat8/debrief", /* placeholder, replace before launch */
    siteUrl: "moat8.ai"
  },

  capture: {
    industries: [
      "Software & Technology",
      "Financial Services",
      "Healthcare & Life Sciences",
      "Retail & E-commerce",
      "Manufacturing & Industrial",
      "Professional Services",
      "Real Estate & Construction",
      "Media & Marketing",
      "Education",
      "Logistics & Transportation",
      "Energy & Utilities",
      "Other"
    ],
    sizes: ["Under 50", "50 to 200", "200 to 500", "500 to 2000", "Over 2000"],
    roles: ["CEO or Founder", "C-level executive", "VP or Director", "Other"]
  },

  dimensions: [
    {
      id: "strategy",
      name: "Strategy & Leadership",
      short: "Strategy",
      blurb: "Whether AI is a leadership priority with an owner, a budget and expected outcomes, or a side experiment.",
      questions: [
        {
          id: "S1",
          text: "Where does AI sit in your company strategy today?",
          options: [
            "It does not appear in our strategy.",
            "It comes up in leadership conversations, but nothing is written down.",
            "We have stated AI goals for this year.",
            "AI goals are tied to revenue or cost targets and reviewed at least quarterly."
          ]
        },
        {
          id: "S2",
          text: "Who owns the AI agenda in your company?",
          options: [
            "No one, honestly.",
            "Someone interested pushes it on top of their day job.",
            "A named owner, as part of their role.",
            "A dedicated leader with a mandate and a budget."
          ]
        },
        {
          id: "S3",
          text: "Is there money set aside for AI in the next 12 months?",
          salesSignal: "budget",
          options: [
            "No.",
            "We approve spend case by case.",
            "There is a budget for tools and licenses.",
            "There is a budget for tools, projects, and outside expertise."
          ]
        },
        {
          id: "S4",
          text: "How often does your leadership team use AI tools themselves?",
          options: [
            "Rarely or never.",
            "A few tried it out of curiosity.",
            "Several leaders use it weekly.",
            "It is part of how leadership works every day."
          ]
        },
        {
          id: "S5",
          text: "What do you expect AI to change in your business in the next 12 months?",
          options: [
            "Honestly, we do not know yet.",
            "General efficiency, nothing specific.",
            "Specific improvements in one or two functions.",
            "Measurable impact we have already put numbers on."
          ]
        }
      ]
    },
    {
      id: "people",
      name: "People & Adoption",
      short: "People",
      blurb: "How broadly and deeply the team actually uses AI, and whether the culture pulls or resists.",
      questions: [
        {
          id: "P1",
          text: "What share of your team uses AI tools at least weekly?",
          options: [
            "Under 10 percent.",
            "10 to 30 percent.",
            "More than 30, up to 70 percent.",
            "More than 70 percent."
          ]
        },
        {
          id: "P2",
          text: "What AI tooling does the company actually pay for?",
          options: [
            "Nothing. People use free personal accounts.",
            "A few individual subscriptions, reimbursed here and there.",
            "Company licenses for key teams.",
            "Company-wide tooling with proper onboarding."
          ]
        },
        {
          id: "P3",
          text: "How do people learn to use AI at your company?",
          options: [
            "They do not.",
            "On their own, if they care.",
            "We have run workshops or trainings.",
            "Ongoing enablement: internal champions, shared playbooks, examples that spread."
          ]
        },
        {
          id: "P4",
          text: "What best describes your team's attitude toward AI?",
          options: [
            "Skepticism, or quiet fear for jobs.",
            "Curiosity, with a few enthusiasts.",
            "Most people see practical value.",
            "The team proposes AI use cases without being asked."
          ]
        },
        {
          id: "P5",
          text: "If your most AI-savvy person left tomorrow, what would happen to AI at your company?",
          options: [
            "Not much is happening anyway.",
            "It would mostly stop.",
            "It would slow down but survive.",
            "Little would change: the knowledge is shared, not personal."
          ]
        }
      ]
    },
    {
      id: "data",
      name: "Data & Knowledge",
      short: "Data",
      blurb: "Whether company knowledge and data are in a state AI can actually use: documented, findable, connected, governed.",
      questions: [
        {
          id: "K1",
          text: "Where does knowledge about how your company works actually live?",
          options: [
            "In people's heads.",
            "Scattered across documents, chats and inboxes.",
            "Partly structured in a few systems.",
            "Centralized, searchable and kept current."
          ]
        },
        {
          id: "K2",
          text: "Could a new senior manager learn your key processes without asking colleagues?",
          options: [
            "No chance.",
            "Fragments, at best.",
            "Mostly, with some gaps.",
            "Yes, the documentation is good enough."
          ]
        },
        {
          id: "K3",
          text: "How would you describe your core business data (clients, sales, operations)?",
          options: [
            "Spreadsheets everywhere, versions unclear.",
            "Several systems that do not talk to each other.",
            "Main systems are connected.",
            "One source of truth, with someone watching data quality."
          ]
        },
        {
          id: "K4",
          text: "If you pointed an AI tool at your company data today and asked a real business question, what would happen?",
          options: [
            "Our data is too scattered for that to work at all.",
            "It would take weeks of cleanup before anything useful came out.",
            "It would work in a few well-kept areas.",
            "It would work across most of the business."
          ]
        },
        {
          id: "K5",
          text: "Who decides what company data AI tools are allowed to see?",
          options: [
            "No one has thought about it.",
            "By default we share nothing, so nothing moves.",
            "Informal rules, case by case.",
            "A clear policy that balances access and safety."
          ]
        }
      ]
    },
    {
      id: "process",
      name: "Processes & Integration",
      short: "Process",
      blurb: "Whether AI is embedded in recurring business processes with measured results, or stays at the level of personal productivity islands.",
      questions: [
        {
          id: "W1",
          text: "Is AI part of any recurring business process, beyond personal productivity?",
          options: [
            "No.",
            "One or two experiments.",
            "Several processes in one or two functions.",
            "Core workflows across the company."
          ]
        },
        {
          id: "W2",
          text: "Do you measure what AI actually changes in your business?",
          options: [
            "There is nothing to measure yet.",
            "Anecdotes and gut feel.",
            "Before-and-after numbers on some initiatives.",
            "Tracked metrics, reviewed regularly."
          ]
        },
        {
          id: "W3",
          text: "What happened with the AI initiatives you have tried so far?",
          salesSignal: "triedFailed",
          options: [
            "We have not really tried yet.",
            "We tried, and it quietly died.",
            "Mixed: some stuck, some did not.",
            "Most shipped and still run."
          ]
        },
        {
          id: "W4",
          text: "When your company builds an AI solution, how does it usually happen?",
          options: [
            "It does not happen.",
            "Someone hacks something together on the side.",
            "Ad hoc projects with IT or an outside vendor.",
            "A repeatable path: owner, budget, acceptance criteria."
          ]
        },
        {
          id: "W5",
          text: "How deeply are AI tools wired into your systems?",
          options: [
            "We do not really use AI tools yet, or people copy-paste to and from a chatbot.",
            "AI features built into the tools we already use (Microsoft Copilot or similar).",
            "Connected to one or two internal systems.",
            "Reading and writing across core systems."
          ]
        }
      ]
    },
    {
      id: "agentic",
      name: "Agentic Readiness",
      short: "Agentic",
      blurb: "Whether your company could support autonomous AI agents that act, not just answer: context, systems, trust and supervision.",
      questions: [
        {
          id: "A1",
          text: "If a smart outsider read your process documentation, could they run one of your key processes?",
          options: [
            "We have no such documentation.",
            "They would get the general idea, not the reality.",
            "Mostly, with a few phone calls.",
            "Yes. The documentation matches reality."
          ]
        },
        {
          id: "A2",
          text: "Can software connect to your core systems (CRM, ERP, support desk) through APIs?",
          options: [
            "I do not know.",
            "Mostly closed or legacy systems.",
            "Some have usable APIs.",
            "Most are modern and API-accessible."
          ]
        },
        {
          id: "A3",
          text: "Does any software in your company already take actions without a human clicking?",
          options: [
            "No. A person clicks everything.",
            "Simple rule-based automations.",
            "Automations across several functions.",
            "AI-driven actions with human oversight."
          ]
        },
        {
          id: "A4",
          text: "Imagine an AI agent makes a small mistake in a low-stakes task. What happens in your company?",
          options: [
            "It would be shut down the same day.",
            "Tolerated once, but trust would drop sharply.",
            "Accepted within limits we agreed upfront.",
            "We expect occasional errors: we agreed upfront how many are acceptable and who reviews them."
          ]
        },
        {
          id: "A5",
          text: "Who would supervise autonomous agents if you deployed them next quarter?",
          options: [
            "No one comes to mind.",
            "IT, when they have time.",
            "A named person could take it on.",
            "An owner with time, mandate and interest already exists."
          ]
        }
      ]
    }
  ],

  /* Unscored. Feeds the sales signal layer only. */
  finalQuestion: {
    id: "U1",
    dimensionLabel: "One last thing",
    text: "When do you want the first measurable results from AI?",
    salesSignal: "urgency",
    options: [
      "No particular timeline.",
      "Sometime this year.",
      "This quarter.",
      "Yesterday. There is real pressure: board, competitors, or costs."
    ]
  },

  acts: [
    { id: 1, name: "You and AI", sub: "AI in individual hands" },
    { id: 2, name: "Your company and AI", sub: "AI in the company's bloodstream" },
    { id: 3, name: "Your company on AI", sub: "The company runs on AI" }
  ],

  levels: [
    {
      n: 1, name: "Explorer", act: 1, min: 0, max: 16,
      portrait: "AI lives in pockets of your company. A few people experiment, mostly on their own accounts, and the company as a system has not yet responded.",
      ceiling: "Point wins for individuals, invisible in the P&L, and quiet data risk nobody owns.",
      trigger: "Half our people already use this. We should get organized."
    },
    {
      n: 2, name: "Adopter", act: 1, min: 17, max: 33,
      portrait: "Your company has responded: licenses, maybe a workshop, maybe a policy. It feels like progress, and in our experience this is where companies most often stall.",
      ceiling: "The plateau: tools bought, training done, nothing measurable changed.",
      trigger: "We bought the tools and trained people. Where are the results?"
    },
    {
      n: 3, name: "Operator", act: 2, min: 34, max: 50,
      portrait: "AI works inside real processes. You have started describing how your company actually runs, and the first real returns are showing.",
      ceiling: "Everything depends on the two or three people who hold the process knowledge.",
      trigger: "I cannot hold all of this together myself anymore."
    },
    {
      n: 4, name: "Delegator", act: 2, min: 51, max: 67,
      portrait: "Parts of the work run without a person in every loop. Your teams set goals instead of clicking buttons.",
      ceiling: "Islands of automation: each team has its own stack, nothing is connected end to end.",
      trigger: "It works for one team. How do we make it work for the whole company?"
    },
    {
      n: 5, name: "Orchestrator", act: 3, min: 68, max: 84,
      portrait: "Agents work across functions on shared context. AI spend is a normal operating line, not an experiment budget. In our experience, few companies get this far.",
      ceiling: "The org chart and KPIs were designed for the previous company.",
      trigger: "The system works, but we still plan like it is three years ago."
    },
    {
      n: 6, name: "AI-Native", act: 3, min: 85, max: 100,
      portrait: "Your company redesigns itself around what AI makes possible: structure, roles and products included. You are in territory most of the market has only read about.",
      ceiling: "The frontier itself: the next form of the company is not written anywhere yet.",
      trigger: ""
    }
  ],

  /* Per-dimension maturity bands used for roadmap assembly. */
  bands: [
    { id: "foundation", name: "Foundation", min: 0, max: 33 },
    { id: "momentum", name: "Momentum", min: 34, max: 67 },
    { id: "frontier", name: "Frontier", min: 68, max: 100 }
  ],

  resultsCopy: {
    strengthTitle: "Your strongest dimension",
    pdfNote: "Your full 30, 90 and 180 day roadmap is in the PDF.",
    reportDisclaimer: "Scores are based on self-reported answers. The moat8 AI Maturity Index v1 does not include industry benchmarks. Methodology: moat8.ai. Independent validation with a European management institute is in development."
  }
};
