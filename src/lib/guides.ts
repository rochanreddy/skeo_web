/**
 * The guides at /guides/<slug> — every word, in page order.
 *
 * Written for search and answer engines as much as for readers: each guide
 * opens with a one-paragraph answer to the question in its title (the part an
 * engine quotes), then the detail, then a short FAQ that is marked up exactly
 * as shown. The page, the JSON-LD and llms.txt all read from here.
 *
 * Facts about other companies' products are kept to what those products have
 * shipped and are unlikely to rename — no model version numbers and no prices,
 * which go stale within months and make a guide look abandoned.
 */

export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'list'; items: readonly string[] }
  | { type: 'steps'; items: readonly { title: string; text: string }[] }
  | { type: 'table'; head: readonly string[]; rows: readonly (readonly string[])[] }

export type Guide = {
  slug: string
  /** The page's h1, and the question it answers. */
  title: string
  /** <title> and the share card; the layout appends "· skeo". */
  metaTitle: string
  description: string
  /** ISO dates. `updated` is shown on the page and marked up as dateModified. */
  published: string
  updated: string
  readMins: number
  /** The answer, first. */
  answer: string
  sections: readonly { heading: string; blocks: readonly GuideBlock[] }[]
  faq: readonly { q: string; a: string }[]
  cta: { title: string; text: string; label: string; href: string }
  keywords: readonly string[]
}

export const GUIDES: readonly Guide[] = [
  {
    slug: 'how-to-learn-n8n',
    title: 'How to learn n8n in 2026',
    metaTitle: 'How to learn n8n in 2026 — a 4-week plan for beginners',
    description:
      'A practical 4-week plan to learn n8n from zero: workflows, data and logic, AI agents, chatting with your documents and going live — no coding required.',
    published: '2026-10-26',
    updated: '2026-10-26',
    readMins: 7,
    answer:
      'n8n is a workflow automation tool: you connect apps with blocks called nodes, and work that used to be done by hand runs on its own. You can learn it in about four weeks at 30–60 minutes a day — week 1 the basics (triggers, nodes, data), week 2 logic, week 3 AI agents, week 4 chatting with your documents and putting workflows live. You do not need to code; build one small, real workflow every week instead of watching tutorials.',
    sections: [
      {
        heading: 'What is n8n?',
        blocks: [
          { type: 'p', text: 'n8n (said “n-eight-n”) lets you build automations on a visual canvas. Each workflow starts with a trigger — a form is submitted, an email arrives, it is 9am on Monday — and then runs a chain of nodes that read, change and send data between your apps.' },
          { type: 'p', text: 'It connects to hundreds of apps out of the box, and to almost anything else through its HTTP Request node. What made it popular with AI builders is its AI nodes: you can drop a language model, an AI agent with tools, or a search over your own documents straight into a workflow.' },
        ],
      },
      {
        heading: 'Do you need to know how to code?',
        blocks: [
          { type: 'p', text: 'No. Most workflows are built by dragging nodes and filling in fields. Two things help, and both are learnable in an afternoon:' },
          { type: 'list', items: [
            'Reading JSON — the shape data takes as it moves between nodes.',
            'Simple expressions — small snippets in {{ }} that pull a value from an earlier step, like a customer’s name.',
          ] },
          { type: 'p', text: 'There is a Code node for JavaScript or Python when you need it, but plenty of people use n8n for years without opening it.' },
        ],
      },
      {
        heading: 'n8n Cloud or self-hosted?',
        blocks: [
          { type: 'table', head: ['', 'n8n Cloud', 'Self-hosted'], rows: [
            ['Set-up', 'Sign up and start building', 'You run it on your own server or computer'],
            ['Cost', 'Paid plans, with a free trial', 'The Community Edition is free to run'],
            ['Upkeep', 'n8n handles updates and uptime', 'You handle updates, backups and security'],
            ['Best for', 'Learning fast, small teams', 'Developers, or data that must stay in-house'],
          ] },
          { type: 'p', text: 'For learning, start on the cloud trial or run it locally on your laptop. Decide about hosting once you have a workflow worth keeping.' },
        ],
      },
      {
        heading: 'A 4-week plan to learn n8n',
        blocks: [
          { type: 'steps', items: [
            { title: 'Week 1 — The basics', text: 'Triggers, nodes, credentials and how data flows as JSON. Build: a form that saves each reply to Google Sheets and sends you an email.' },
            { title: 'Week 2 — Data and logic', text: 'IF and Switch to branch, Merge to combine, loops over many items, and expressions to reshape data. Build: a lead tracker that sorts new leads and alerts the right person.' },
            { title: 'Week 3 — AI agents', text: 'Add a chat model, then an AI Agent node with memory and tools (search, a sheet, an API). Ask the model for structured JSON so the next node never breaks. Build: a support agent that answers common questions and hands the rest to a human.' },
            { title: 'Week 4 — Your documents, and going live', text: 'Load your PDFs into a vector store and let the agent answer from them, with sources. Then add error workflows, a human approval step before anything reaches a customer, and run it on a schedule. Build: a document chatbot your team can use.' },
          ] },
        ],
      },
      {
        heading: 'Five beginner projects worth building',
        blocks: [
          { type: 'list', items: [
            'Lead pipeline — form → AI scores the lead → message to your team → row in your CRM.',
            'Meeting notes → action items — transcript in, decisions, owners and dates out.',
            'Weekly report — numbers pulled on a schedule, a short written summary emailed every Monday.',
            'Content pipeline — one long post turned into drafts for LinkedIn, a newsletter and short tips.',
            'Document chatbot — answers questions from your own PDFs and shows where each answer came from.',
          ] },
        ],
      },
      {
        heading: 'Mistakes that slow beginners down',
        blocks: [
          { type: 'list', items: [
            'Starting with the impressive workflow instead of the boring, frequent one.',
            'Letting an AI node return free text — ask for JSON and check it.',
            'Sending anything to a customer without a human approval step.',
            'No error workflow, so a failed run goes unnoticed for days.',
            'Watching tutorials for weeks without shipping a single workflow.',
          ] },
        ],
      },
    ],
    faq: [
      { q: 'How long does it take to learn n8n?', a: 'About four weeks at 30–60 minutes a day to build useful workflows with AI agents. You will be making simple automations in your first week.' },
      { q: 'Is n8n free?', a: 'The self-hosted Community Edition is free to run. n8n Cloud is a paid service with a free trial.' },
      { q: 'Is n8n better than Zapier or Make?', a: 'n8n gives you more control, can be self-hosted and has strong AI agent features. Zapier is quicker for simple two-app automations. Pick n8n if you want to build AI workflows or keep data on your own server.' },
      { q: 'Can I get a job with n8n skills?', a: 'Automation and AI workflow skills are in demand for operations, marketing and freelance roles. A portfolio of three or four working n8n workflows, each solving a real problem, is what gets noticed.' },
    ],
    cta: {
      title: 'Learn n8n with real projects',
      text: 'Everything AI covers n8n automations and AI agents alongside Claude, ChatGPT and 50+ other tools — with projects and a certificate.',
      label: 'See Everything AI',
      href: '/campaign/everything-ai',
    },
    keywords: ['how to learn n8n', 'n8n tutorial', 'n8n for beginners', 'n8n AI agent', 'n8n course', 'workflow automation'],
  },
  {
    slug: 'claude-vs-chatgpt-for-work',
    title: 'Claude vs ChatGPT for work',
    metaTitle: 'Claude vs ChatGPT for work — which should you use, and when?',
    description:
      'Claude vs ChatGPT for real work: long documents, writing, coding, images, automation and custom assistants — a task-by-task comparison and how to choose.',
    published: '2026-10-26',
    updated: '2026-10-26',
    readMins: 6,
    answer:
      'Both are excellent, and most professionals end up using both. Claude is usually the stronger choice for long documents, careful writing and coding — Claude Code in particular. ChatGPT is broader: built-in image generation, voice, custom GPTs and a large ecosystem. Choose by your main task: mostly reading, writing and building software, start with Claude; mostly varied everyday tasks that include images, start with ChatGPT. Learn one deeply first, then add the other.',
    sections: [
      {
        heading: 'Task by task',
        blocks: [
          { type: 'table', head: ['Task', 'Claude', 'ChatGPT'], rows: [
            ['Long documents and research', 'Strong at reading long reports and contracts closely and citing what it used', 'Deep research runs multi-step web research with sources'],
            ['Writing in your voice', 'Known for natural, less formulaic writing', 'Canvas makes editing a draft together easy'],
            ['Coding', 'Claude Code works inside your real project: edits files and runs commands', 'Writes and explains code well in chat'],
            ['Images', 'Focused on text, code and analysis', 'Image generation built in'],
            ['Multi-step tasks', 'Cowork takes on tasks across your own files', 'Agent mode carries out tasks on the web'],
            ['Reusable assistants', 'Projects keep your files and instructions for every chat', 'Projects, plus custom GPTs you can share'],
            ['Connecting your tools', 'Connectors (built on MCP) link it to apps you use', 'Apps and connectors link it to your tools'],
          ] },
          { type: 'p', text: 'Both have a free plan and paid plans, and both add features often — check what the free plan includes before you decide.' },
        ],
      },
      {
        heading: 'When to pick Claude',
        blocks: [
          { type: 'list', items: [
            'Your work is reading: reports, research papers, policies, contracts.',
            'You write a lot and want drafts that need less fixing.',
            'You build software, or want to — Claude Code is one of the most capable coding tools available.',
            'You want an assistant that sticks closely to detailed instructions.',
          ] },
        ],
      },
      {
        heading: 'When to pick ChatGPT',
        blocks: [
          { type: 'list', items: [
            'You need images, voice conversations or both in the same tool.',
            'You want to build and share custom GPTs with your team.',
            'Your tasks are varied and you want one tool that does a bit of everything.',
            'Your company already uses it, so templates and habits exist.',
          ] },
        ],
      },
      {
        heading: 'The smarter answer: learn one properly',
        blocks: [
          { type: 'p', text: 'The difference between a beginner and an expert is far bigger than the difference between Claude and ChatGPT. What matters most transfers between them:' },
          { type: 'list', items: [
            'Give context: who it is for, what good looks like, an example.',
            'Keep reference files and instructions in a Project so you stop re-explaining yourself.',
            'Ask for structure — tables, checklists, step-by-step plans — and ask it to list its assumptions.',
            'Check anything that matters: numbers, names, dates and claims.',
          ] },
          { type: 'p', text: 'Pick the one that fits your main task, use it every day for a month on real work, then add the other for what it does better.' },
        ],
      },
    ],
    faq: [
      { q: 'Is Claude better than ChatGPT?', a: 'Neither is better at everything. Claude is often preferred for long documents, writing and coding; ChatGPT for images, voice, custom GPTs and breadth. The better one is the one that fits your main task.' },
      { q: 'Which is better for coding?', a: 'Claude, for most developers — especially Claude Code, which works inside your project, edits files and runs commands. ChatGPT is also strong for explaining and writing code in chat.' },
      { q: 'Can I use both?', a: 'Yes, and many professionals do. A common split is Claude for documents, writing and code, and ChatGPT for images and quick everyday questions.' },
      { q: 'Do I need a paid plan?', a: 'No. Both have free plans that are enough to learn on. Paid plans add higher limits and features like Claude Code, Cowork, deep research and agent mode.' },
    ],
    cta: {
      title: 'Get good at Claude, fast',
      text: 'The skeo Claude Course covers Chat, Projects, long-document research, Cowork and Claude Code — with four real projects and a verified certificate.',
      label: 'See the Claude Course',
      href: '/campaign/claude-intro',
    },
    keywords: ['Claude vs ChatGPT', 'Claude or ChatGPT for work', 'is Claude better than ChatGPT', 'Claude vs ChatGPT for coding', 'best AI assistant for work'],
  },
  {
    slug: 'what-is-claude-code',
    title: 'What is Claude Code?',
    metaTitle: 'What is Claude Code? How it works and how to start',
    description:
      'Claude Code is Anthropic’s AI coding tool: describe what you want and it reads your project, edits files and runs commands. What it does, who it is for and how to start.',
    published: '2026-10-26',
    updated: '2026-10-26',
    readMins: 6,
    answer:
      'Claude Code is Anthropic’s AI coding tool. Instead of copying code in and out of a chat, you give it a task in plain English and it works inside your actual project: it reads the code, plans the change, edits files, runs commands and tests, and shows you what it did for you to review. It runs in the terminal, in editors like VS Code and JetBrains, in the Claude desktop app and on the web, and it needs a paid Claude plan or an API account.',
    sections: [
      {
        heading: 'What Claude Code does',
        blocks: [
          { type: 'list', items: [
            'Explains a codebase you have never seen: “how does login work here?”',
            'Builds features across many files at once, not one snippet at a time.',
            'Fixes bugs: reads the error, finds the cause, makes the change and runs the tests.',
            'Runs commands for you — installs, builds, tests, git — asking permission first.',
            'Writes commit messages and pull request descriptions.',
          ] },
        ],
      },
      {
        heading: 'How is it different from asking a chatbot for code?',
        blocks: [
          { type: 'table', head: ['', 'Chat', 'Claude Code'], rows: [
            ['Sees your project', 'Only what you paste in', 'Reads the files it needs itself'],
            ['Makes changes', 'You copy code back by hand', 'Edits the files directly'],
            ['Checks its work', 'You run it and report errors', 'Runs the build and tests itself'],
            ['Size of task', 'A function or a snippet', 'A feature across many files'],
          ] },
          { type: 'p', text: 'The skill shifts from typing code to directing the work: describing the task clearly, reviewing what it changed, and steering it when it goes the wrong way.' },
        ],
      },
      {
        heading: 'Who is it for?',
        blocks: [
          { type: 'p', text: 'Developers use it to move faster on real codebases. But it is also how many non-programmers now build their first working apps and internal tools: you describe what you want, and learn to read and judge what it produces. You do not need to be an expert — you do need to review the result, and to learn the basics as you go.' },
        ],
      },
      {
        heading: 'How to start with Claude Code',
        blocks: [
          { type: 'steps', items: [
            { title: 'Get access', text: 'A paid Claude plan, or an API account on the Claude Console. Install it using the instructions in Anthropic’s documentation, or use it from the Claude desktop app or the web.' },
            { title: 'Open a project', text: 'Start it in a project folder that is under git, so every change can be seen and undone.' },
            { title: 'Ask it to explain first', text: '“Explain how this project is organised.” It is the fastest way to learn a codebase and to see how Claude reads it.' },
            { title: 'Make one small change', text: 'A specific, checkable task: “add a dark mode toggle to the settings page.” Review the changes before you accept them.' },
            { title: 'Write a CLAUDE.md', text: 'A file in the project with your conventions, how to run the tests and what never to touch. Claude Code reads it at the start of every session.' },
          ] },
        ],
      },
      {
        heading: 'Tips for getting good results',
        blocks: [
          { type: 'list', items: [
            'Be specific about the outcome, and say how you will check it.',
            'For bigger work, ask for a plan first and agree it before any code is written.',
            'Keep tasks small and commit after each one that works.',
            'Read the changes. You are responsible for what goes live, not the tool.',
            'Never paste passwords or API keys into the conversation.',
          ] },
        ],
      },
    ],
    faq: [
      { q: 'Is Claude Code free?', a: 'No. It needs a paid Claude plan or an API account with usage billing. The free Claude plan does not include it.' },
      { q: 'Do I need to know how to code to use Claude Code?', a: 'It helps, but beginners do build working apps with it by describing what they want and reviewing the result. You will learn faster if you ask it to explain each change.' },
      { q: 'Where does Claude Code run?', a: 'In your terminal, in editors such as VS Code and JetBrains, in the Claude desktop app and on the web.' },
      { q: 'Is it safe to let it run commands?', a: 'By default it asks before running commands or editing files, and you can choose what it may do without asking. Work in a git project so every change can be reviewed and undone.' },
    ],
    cta: {
      title: 'Learn Claude Code from zero',
      text: 'The skeo Claude Course teaches Claude Code step by step — no coding background needed — and you finish by shipping a working web app.',
      label: 'See the Claude Course',
      href: '/campaign/claude-intro',
    },
    keywords: ['what is Claude Code', 'Claude Code tutorial', 'how to use Claude Code', 'Claude Code for beginners', 'AI coding tool'],
  },
  {
    slug: 'how-to-learn-claude',
    title: 'How to learn Claude: a beginner’s plan',
    metaTitle: 'How to learn Claude — a 4-week plan for beginners',
    description:
      'Learn Claude from zero in four weeks: good prompts, Projects, long documents, research and Artifacts, then Cowork and Claude Code. No coding needed.',
    published: '2026-12-09',
    updated: '2026-12-09',
    readMins: 7,
    answer:
      'Claude is Anthropic’s AI assistant, and you can learn to use it well in about four weeks at 30–60 minutes a day. Week 1: clear prompts with context and examples. Week 2: Projects, so Claude keeps your files and instructions. Week 3: long documents, research and Artifacts. Week 4: hand over whole tasks with Cowork, or build a small tool with Claude Code. You do not need to code. Use it on your real work every day instead of collecting prompt lists.',
    sections: [
      {
        heading: 'What is Claude?',
        blocks: [
          { type: 'p', text: 'Claude is an AI assistant made by Anthropic. You can use it on the web, in the desktop app for Mac and Windows, and on iPhone and Android. It reads and writes text, looks at images, screenshots and PDFs, analyses spreadsheets and writes code.' },
          { type: 'p', text: 'There is a free plan that is enough to learn on. Paid plans add higher limits and features such as Research, Cowork and Claude Code.' },
        ],
      },
      {
        heading: 'The parts of Claude worth knowing',
        blocks: [
          { type: 'table', head: ['Feature', 'What it is for'], rows: [
            ['Chat', 'Questions, drafts, explanations, quick analysis'],
            ['Projects', 'A workspace that keeps your files and instructions, so you stop re-explaining yourself'],
            ['Artifacts', 'Documents, diagrams, charts and small apps Claude builds next to the chat'],
            ['Research', 'Multi-step searches across the web and your tools, with sources'],
            ['Connectors', 'Links Claude to apps you already use, such as your email, calendar and documents'],
            ['Cowork', 'Hands Claude a whole task on the files on your computer'],
            ['Claude Code', 'Builds and changes software inside a real project'],
          ] },
        ],
      },
      {
        heading: 'A 4-week plan to learn Claude',
        blocks: [
          { type: 'steps', items: [
            { title: 'Week 1: Prompts that work', text: 'Say who it is for, what good looks like and give one example. Ask for a format: a table, a checklist, a plan. Ask it to list its assumptions. Build: an email, a summary and a plan from your own work this week.' },
            { title: 'Week 2: Projects', text: 'Make a Project for one area of your work. Add reference files and instructions (your tone, your audience, what to avoid). Build: a Project that drafts your weekly update in your own voice.' },
            { title: 'Week 3: Documents, research and Artifacts', text: 'Upload a long report or contract and ask questions about it, with quotes. Run a research question and check the sources. Ask for an Artifact: a chart, a one-page brief or a simple calculator. Build: a cited brief on a decision you need to make.' },
            { title: 'Week 4: Hand over whole tasks', text: 'Give Cowork a real task on your files, such as sorting a folder of receipts into a spreadsheet. Or open Claude Code and build a small tool step by step. Build: one task you no longer do by hand.' },
          ] },
        ],
      },
      {
        heading: 'Mistakes that slow beginners down',
        blocks: [
          { type: 'list', items: [
            'One-line prompts with no context, then blaming the answer.',
            'Starting a new chat every time instead of keeping a Project.',
            'Trusting numbers, names, dates and quotes without checking them.',
            'Pasting passwords, client secrets or personal data into a chat.',
            'Collecting prompt lists instead of using Claude on real work every day.',
          ] },
        ],
      },
    ],
    faq: [
      { q: 'How long does it take to learn Claude?', a: 'About four weeks at 30–60 minutes a day to use it well across writing, documents, research and small automations. You will see better answers in your first week, once you give it context.' },
      { q: 'Is Claude free?', a: 'There is a free plan that is enough to learn the basics. Paid plans add higher limits and features such as Research, Cowork and Claude Code.' },
      { q: 'Do I need to know how to code to learn Claude?', a: 'No. Almost everything is done in plain English. Even Claude Code can be learned by beginners who ask it to explain each change.' },
      { q: 'Is Claude good for students and job seekers?', a: 'Yes. It helps you understand hard material, draft and edit applications and build projects you can show. Use it to learn, not to hand in work you cannot explain.' },
    ],
    cta: {
      title: 'Learn Claude with real projects',
      text: 'The skeo Claude Course covers Chat, Projects, research, Cowork, Claude Code and Design, with projects and a verified certificate. No coding needed.',
      label: 'See the Claude Course',
      href: '/campaign/claude-intro',
    },
    keywords: ['how to learn Claude', 'Claude AI tutorial', 'Claude for beginners', 'how to use Claude AI', 'Claude course'],
  },
  {
    slug: 'how-to-write-ai-prompts',
    title: 'How to write better AI prompts',
    metaTitle: 'How to write better AI prompts — a simple 5-part method',
    description:
      'A simple way to write prompts that work in Claude, ChatGPT and other AI tools: give context, the task, an example, a format and a check. With before-and-after examples.',
    published: '2026-12-09',
    updated: '2026-12-09',
    readMins: 5,
    answer:
      'A good prompt gives the AI what a new colleague would need: context (who it is for and why), the task, an example of what good looks like, the format you want back and how to check it. Most weak answers come from missing context, not from the wrong words. Write a few sentences, not a few words, then improve the answer with follow-ups instead of starting over.',
    sections: [
      {
        heading: 'The 5 parts of a good prompt',
        blocks: [
          { type: 'steps', items: [
            { title: 'Context', text: 'Who you are, who it is for and why it matters. “I run a small bakery in Pune and this goes to my regular customers.”' },
            { title: 'Task', text: 'One clear job with a verb. “Write a WhatsApp message announcing our new Sunday brunch.”' },
            { title: 'Example', text: 'Paste something you liked, or describe the tone. “Warm and short, like this message we sent last month: …”' },
            { title: 'Format', text: 'Length and shape. “Under 60 words, one emoji at most, end with the booking link.”' },
            { title: 'Check', text: 'Ask it to test its own work. “Give me three versions and say which you would send and why.”' },
          ] },
        ],
      },
      {
        heading: 'Before and after',
        blocks: [
          { type: 'table', head: ['Weak prompt', 'Better prompt'], rows: [
            ['Write a LinkedIn post about AI.', 'I am a finance analyst. Write a LinkedIn post for other analysts about one way I used AI to cut my month-end report from a day to two hours. Plain words, no hype, under 150 words, end with a question.'],
            ['Summarise this report.', 'Summarise this report for my manager, who has two minutes. Five bullet points: the decision needed, the cost, the risk, the deadline and your recommendation. Quote the page for each number.'],
            ['Help me prepare for an interview.', 'I have an interview for a junior data analyst role. Ask me one likely question at a time, wait for my answer, then tell me what was strong and what to fix.'],
          ] },
        ],
      },
      {
        heading: 'Habits that make every prompt better',
        blocks: [
          { type: 'list', items: [
            'Keep the chat going: “shorter”, “more formal”, “use the second idea” beat a fresh start.',
            'Ask it to ask you questions first when the task is big or unclear.',
            'Save prompts that work, and keep standing instructions in a Project or custom instructions.',
            'Ask for its assumptions and sources, and check numbers, names and dates yourself.',
            'Never paste passwords, private keys or other people’s personal data.',
          ] },
        ],
      },
    ],
    faq: [
      { q: 'What is prompt engineering?', a: 'Writing instructions so an AI gives you useful, reliable results. For most people it means giving clear context, a task, an example, a format and a way to check the answer.' },
      { q: 'Do the same prompts work in Claude and ChatGPT?', a: 'Mostly, yes. Clear context and a clear format help every AI tool. Small differences in style show up, so test your important prompts in the tool you use.' },
      { q: 'How long should a prompt be?', a: 'Long enough to include context, the task and the format: usually a few sentences. For big jobs, a paragraph plus an example or a file is normal.' },
      { q: 'Should I use prompt templates?', a: 'They are a good start, but the best prompts include details only you know: your audience, your goal and an example of good work.' },
    ],
    cta: {
      title: 'Practise prompting on real work',
      text: 'Everything AI teaches prompting in Claude, ChatGPT and 50+ other tools through short daily projects, with a certificate at the end.',
      label: 'See Everything AI',
      href: '/campaign/everything-ai',
    },
    keywords: ['how to write AI prompts', 'prompt engineering for beginners', 'ChatGPT prompts', 'Claude prompts', 'better prompts'],
  },
  {
    slug: 'learn-ai-without-coding',
    title: 'How to learn AI with no coding background',
    metaTitle: 'How to learn AI with no coding background — where to start',
    description:
      'You do not need to code to learn AI for work. Which tools to learn first, a 30-day plan, and how to build projects that show employers what you can do.',
    published: '2026-12-09',
    updated: '2026-12-09',
    readMins: 6,
    answer:
      'You do not need to code to learn AI for work. Start with one AI assistant, such as Claude or ChatGPT, and use it on your real tasks every day. Then add one tool for automation (like n8n) or one for building apps (like Lovable), depending on your job. Learn by building small projects, not by watching courses, and keep each one as proof of what you can do. About 30 days of steady practice is enough to be clearly ahead of most of your colleagues.',
    sections: [
      {
        heading: 'What “learning AI” means if you do not code',
        blocks: [
          { type: 'p', text: 'There are two very different paths. One builds AI models: maths, Python and machine learning. The other uses AI tools to do real work faster and better. Most jobs now ask for the second, and it needs no coding.' },
          { type: 'list', items: [
            'Using an AI assistant well: writing, research, analysis and planning.',
            'Automating repeated work by connecting apps.',
            'Building simple apps, sites and tools by describing them.',
            'Judging output: catching errors, checking sources, knowing when not to use AI.',
          ] },
        ],
      },
      {
        heading: 'Which tools to learn first',
        blocks: [
          { type: 'table', head: ['If your work is mostly…', 'Learn first', 'Then add'], rows: [
            ['Writing, reports, research', 'Claude or ChatGPT', 'Research features and Projects'],
            ['Marketing and content', 'ChatGPT or Claude', 'An image tool and a scheduler'],
            ['Operations and admin', 'Claude or ChatGPT', 'n8n for automations'],
            ['Starting a business or side project', 'Claude', 'Lovable to build the app or site'],
            ['Wanting to build software', 'Claude', 'Claude Code'],
          ] },
        ],
      },
      {
        heading: 'A 30-day plan',
        blocks: [
          { type: 'steps', items: [
            { title: 'Days 1–7: One assistant, every day', text: 'Use Claude or ChatGPT for at least one real task a day: an email, a summary, a plan. Practise giving context and asking for a format.' },
            { title: 'Days 8–14: Your own workspace', text: 'Set up a Project with your files and instructions. Do one research question with sources and check them.' },
            { title: 'Days 15–21: One tool for your job', text: 'Pick automation (n8n) or building (Lovable). Build one small thing that saves you or someone else time.' },
            { title: 'Days 22–30: Proof of work', text: 'Finish two projects end to end. Write a short note on each: the problem, what you built and the time it saves. That is your portfolio.' },
          ] },
        ],
      },
      {
        heading: 'How to show employers what you can do',
        blocks: [
          { type: 'list', items: [
            'Show finished projects with real results, not a list of tools.',
            'Describe the problem and the time or money saved in one line each.',
            'Add a verified certificate that links to the work behind it.',
            'Be ready to explain how you checked the AI’s output.',
          ] },
        ],
      },
    ],
    faq: [
      { q: 'Can I learn AI without coding?', a: 'Yes. Using AI tools for writing, research, analysis, automation and building simple apps needs no coding. Coding matters only if you want to build AI models or complex software yourself.' },
      { q: 'Which AI tool should a beginner learn first?', a: 'One general assistant, such as Claude or ChatGPT. It teaches the habits every other tool needs: giving context, asking for a format and checking the answer.' },
      { q: 'How long does it take to learn AI tools?', a: 'About 30 days of daily practice to use one assistant well and build your first projects. Getting good at a second tool takes a few more weeks.' },
      { q: 'Will AI skills help me get a job?', a: 'They help, especially when you can show finished projects. No course can guarantee a job, but proof of real work makes you a stronger candidate.' },
    ],
    cta: {
      title: 'Learn AI tools by building',
      text: 'Everything AI covers Claude, ChatGPT, n8n, Lovable and 50+ more tools through short projects, a verified certificate and a job board. No coding needed.',
      label: 'See Everything AI',
      href: '/campaign/everything-ai',
    },
    keywords: ['learn AI without coding', 'AI for non-technical people', 'AI course for beginners', 'how to start learning AI', 'AI skills for jobs'],
  },
  {
    slug: 'what-is-vibe-coding',
    title: 'What is vibe coding?',
    metaTitle: 'What is vibe coding? How it works, tools and limits',
    description:
      'Vibe coding means building software by describing what you want to an AI and steering the result. How it works, the tools people use and where it goes wrong.',
    published: '2026-12-09',
    updated: '2026-12-09',
    readMins: 5,
    answer:
      'Vibe coding means building software by describing what you want to an AI in plain English, trying what it makes and asking for changes, instead of writing the code yourself. The term was coined by AI researcher Andrej Karpathy in early 2025. Tools like Lovable, Claude Code and Cursor make it possible to build a working app in an afternoon. It is great for prototypes, internal tools and first versions, but anything with real users, payments or private data still needs someone who reviews the code.',
    sections: [
      {
        heading: 'How vibe coding works',
        blocks: [
          { type: 'steps', items: [
            { title: 'Describe', text: '“Build a page where my team can log leads, with a name, a phone number and a status.”' },
            { title: 'Try it', text: 'The tool builds it and shows a working preview.' },
            { title: 'Steer', text: '“Add a filter by status.” “Make the buttons bigger on phones.” “The save button does nothing, fix it.”' },
            { title: 'Ship', text: 'Publish it, connect a database and share the link.' },
          ] },
        ],
      },
      {
        heading: 'Tools people use for vibe coding',
        blocks: [
          { type: 'table', head: ['Tool', 'Best for'], rows: [
            ['Lovable', 'Full web apps from a chat, with logins and a database, no setup'],
            ['Claude Code', 'Building and changing a real project on your computer'],
            ['Cursor', 'An AI code editor for people who also read the code'],
            ['Claude Artifacts', 'Quick small apps, calculators and dashboards inside a chat'],
          ] },
        ],
      },
      {
        heading: 'Where vibe coding goes wrong',
        blocks: [
          { type: 'list', items: [
            'Security: keys left in the code, or a database anyone can read.',
            'Silent errors: it looks right but does the wrong thing with some data.',
            'Messy growth: after many changes nobody, including the AI, understands the app.',
            'Cost: a large app can use a lot of credits as you keep asking for fixes.',
          ] },
          { type: 'p', text: 'The fix is the same in every case: keep each change small, test it yourself, ask the AI to explain what it changed and get a developer to review anything that handles money or personal data.' },
        ],
      },
    ],
    faq: [
      { q: 'Who coined the term vibe coding?', a: 'Andrej Karpathy, an AI researcher and a founding member of OpenAI, in a post in early 2025.' },
      { q: 'Can I build a real app with vibe coding?', a: 'Yes, for prototypes, internal tools and first versions. For an app with many users, payments or private data, have the code reviewed before launch.' },
      { q: 'Do I need to know how to code to vibe code?', a: 'No, but learning to read what the AI writes makes you much better at it. Ask it to explain each change as you go.' },
      { q: 'What is the best tool for vibe coding?', a: 'For a full web app with no setup, Lovable. To work inside a real project on your computer, Claude Code. Many people start in Lovable and move to Claude Code as the project grows.' },
    ],
    cta: {
      title: 'Build your first app with AI',
      text: 'Everything AI covers vibe coding with Lovable and Claude Code, from first prompt to a published app, with a certificate. No coding needed.',
      label: 'See Everything AI',
      href: '/campaign/everything-ai',
    },
    keywords: ['what is vibe coding', 'vibe coding meaning', 'vibe coding tools', 'build an app with AI', 'Lovable vs Claude Code'],
  },
  {
    slug: 'what-is-lovable',
    title: 'What is Lovable?',
    metaTitle: 'What is Lovable? Build a web app from a prompt',
    description:
      'Lovable is an AI app builder: describe a web app in plain English and it builds it, with logins and a database through Supabase. What it does, its limits and how to start.',
    published: '2026-12-09',
    updated: '2026-12-09',
    readMins: 5,
    answer:
      'Lovable is an AI app builder. You describe a web app in plain English, and it builds a working version you can try, change by chatting and publish with one click. It can add logins and a database through Supabase, and sync the code to GitHub so a developer can take it further. It suits founders, freelancers and teams who want a working app or internal tool without hiring a developer for the first version. There is a free plan with a limited number of messages.',
    sections: [
      {
        heading: 'What you can build with Lovable',
        blocks: [
          { type: 'list', items: [
            'Landing pages and simple websites for a business or event.',
            'Internal tools: lead trackers, inventory lists, booking forms.',
            'Dashboards that read from a database or a spreadsheet.',
            'A first version of a startup idea, to show users or investors.',
          ] },
        ],
      },
      {
        heading: 'How to start',
        blocks: [
          { type: 'steps', items: [
            { title: 'Write a clear first prompt', text: 'Who it is for, the main pages and what each one does. “A booking app for a yoga studio: a class list, a booking form and an admin page for the owner.”' },
            { title: 'Change one thing at a time', text: 'Ask for small, specific changes and test each one before the next.' },
            { title: 'Add data and logins', text: 'Connect Supabase when you need users to sign in or data to be saved.' },
            { title: 'Publish', text: 'Publish to a link, then connect your own domain if you have one.' },
          ] },
        ],
      },
      {
        heading: 'Limits to know about',
        blocks: [
          { type: 'list', items: [
            'Each message uses credits, so vague prompts and repeated fixes cost more.',
            'Large apps get harder to change as they grow. Plan the pages before you start.',
            'Check database security rules before real users sign up.',
            'For payments or sensitive data, have a developer review the code.',
          ] },
        ],
      },
    ],
    faq: [
      { q: 'Is Lovable free?', a: 'There is a free plan with a limited number of messages. Paid plans add more messages and features for private projects and teams.' },
      { q: 'Do I need to code to use Lovable?', a: 'No. You build by chatting. Reading a little code helps you spot problems, and you can sync the project to GitHub for a developer to review.' },
      { q: 'Lovable or Claude Code?', a: 'Lovable is faster to start, with hosting and a database built in. Claude Code works inside a project on your computer and gives more control as the app grows. Many people start in Lovable and move to Claude Code later.' },
      { q: 'Can I use my own domain?', a: 'Yes. You can publish a Lovable app and connect a custom domain.' },
    ],
    cta: {
      title: 'Build an app with Lovable',
      text: 'Everything AI includes a Lovable course: build apps from a prompt, add logins and a database with Supabase, and publish. With a certificate.',
      label: 'See Everything AI',
      href: '/campaign/everything-ai',
    },
    keywords: ['what is Lovable', 'Lovable AI', 'Lovable tutorial', 'AI app builder', 'build an app without coding'],
  },
]

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug)
