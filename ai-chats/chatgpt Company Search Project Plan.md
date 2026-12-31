# Company Search Project Plan

> Model: auto | Created: 12/30/2026, 10:36:52 PM | Updated: 12/31/2026, 10:28:14 AM

---

## Human (12/30/2026, 10:37:29 PM):

# Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Thursday, 31 December at 11:59 pm India time**.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[**Download the company list (CSV)**](https://careers.filesure.in/public/data/companies.csv)



Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simpl

lets make a proper process for this tell what we can do&#x20;

---

## ChatGPT (12/30/2026, 10:37:22 PM):

Let's approach this as a **real product engineering assignment**, not just a college-level search page.

My recommendation is to build a polished, production-style company search experience that looks like something FileSure could actually launch on its website.

We have three main goals:

1. **Score well technically:** accurate fuzzy search, old-name matching, company-number search and filters.
2. **Score well visually:** clean, professional interface designed for CAs, lawyers and business owners.
3. **Score well in the AI assessment:** demonstrate how we used AI, verified its output, identified mistakes and improved the implementation.

One important thing: FileSure explicitly wants to see how you work with AI. So we should preserve our actual AI conversations throughout development, not try to recreate them at the end.

# 1. Our project direction

<box border radius="2xl" gap={3} padding={3}>
  <row align="center" justify="between">
    <title size="xl">FileSure</title>
    <badge color="success">Company search</badge>
  </row>
  <text color="secondary" size="xs">INDIAN CORPORATE RECORDS · SEARCH PORTAL</text>
  <title size="2xl">Find the right company.</title>
  Search by company name, CIN, or a previous registered name.
  <box background="surface-secondary" radius="lg" padding={3} gap={2}>
    <row align="center" gap={2}>
      <icon name="search" color="secondary"/>
      <text weight="medium">Search companies...</text>
      <spacer/>
      <badge>⌘ K</badge>
    </row>
  </box>
  <row gap={2}>
    <badge>All states</badge>
    <badge>All statuses</badge>
  </row>
  <divider color="subtle"/>
  <row align="center" justify="between">
    **Search results**
    <text color="secondary" size="xs">Illustrative preview</text>
  </row>
  <box border radius="lg" padding={3} gap={1}>
    **ABC Technologies Private Limited**
    <text color="secondary" size="xs">CIN: U72900MH2020PTC123456</text>
    <row align="center" gap={2}>
      <badge color="success">Active</badge>
      <text color="secondary" size="xs">Maharashtra · Private Limited</text>
    </row>
  </box>
  <box border radius="lg" padding={3} gap={1}>
    **ABC Technology Solutions Limited**
    <text color="secondary" size="xs">CIN: U72200KA2019PLC123457</text>
    <row align="center" gap={2}>
      <badge color="success">Active</badge>
      <text color="secondary" size="xs">Karnataka · Public Limited</text>
    </row>
  </box>
  <caption color="secondary">Visual direction only. These are fictional illustrative records, not actual CSV results.</caption>
</box>

**Design direction:** Minimal corporate SaaS, white/off-white background, deep navy typography, subtle blue accents, clean tables/cards, excellent spacing and responsive layout.

Avoid making it look like a generic AI chatbot or an ordinary college CRUD project.

# 2. Recommended technology stack

We should keep the architecture simple. There are only 600 records, so a backend, database or AI API is unnecessary.

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React + Vite | Application |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Responsive design |
| CSV parsing | PapaParse | Read company dataset |
| Fuzzy search | Fuse.js | Typo-tolerant search |
| Icons | Lucide React | Consistent icons |
| Hosting | Vercel | Public deployment |
| Version control | Git + GitHub | Repository |

### Why Fuse.js?

This is an important architectural decision.

Suppose someone searches:

- `Tata Techonologies` instead of `Tata Technologies`
- A previous company name instead of its current name
- A CIN number
- A partial company name

We need to retrieve relevant records even when the input isn't an exact match.

Fuse.js supports fuzzy matching and weighted search across multiple fields.

Our search priority should be:

1. CIN/company number: exact match and prefix match.
2. Current company name: strongest text relevance.
3. Previous/old company names: strong relevance.
4. Partial and misspelled names: fuzzy matching.

We should not treat a fuzzy CIN match as equally reliable as an exact CIN match.

### 3. Application architecture

<box border radius="lg" padding={3} gap={2}>
  <box background="surface-secondary" radius="md" padding={3} align="center">
    **600-company CSV dataset**
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="surface-secondary" radius="md" padding={3} align="center">
    **PapaParse — CSV processing**
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="surface-secondary" radius="md" padding={3} align="center">
    **Normalization and data preparation**
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="rgba(59,130,246,0.08)" radius="md" padding={3} align="center">
    **Fuse.js — fuzzy search engine**
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <grid columns={2} gap={2}>
    <grid-item>
      <box border radius="md" padding={2} align="center">
        **State filter**
      </box>
    </grid-item>
    <grid-item>
      <box border radius="md" padding={2} align="center">
        **Status filter**
      </box>
    </grid-item>
  </grid>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="surface-secondary" radius="md" padding={3} align="center">
    **Ranked, filtered company results**
  </box>
</box>

No backend is needed for this assignment. We can load the CSV once and perform searches locally in the browser. This keeps the application fast, inexpensive and easy to deploy.

# 4. Features we should implement

Let's divide the functionality into must-have and differentiating features.

### A. Core features — non-negotiable

- Search by current company name.
- Search by former/old company names.
- Search by CIN/company number.
- Typo-tolerant fuzzy matching.
- State dropdown filter.
- Company status filter.
- Clear filters and search.
- Results count.
- Company details in a structured result row/card.
- Responsive mobile layout.

### B. Features that can improve our score

| Feature | Why it matters |
|---|---|
| Highlight matched text | Shows users why a result appeared |
| Search suggestions | Helps users recover from mistakes |
| Search by old name indicator | Makes historical matching understandable |
| Relevance ranking | Keeps the best result first |
| Empty state | Explains what to try next |
| No-results recovery | Suggests shorter or alternative queries |
| Search loading/error state | Handles CSV processing failures |
| Long-input handling | Prevents poor UX with unusual inputs |

One particularly useful detail: if a user searches an old company name, the result should show the current registered name and indicate that the match came from a previous name.

That is a meaningful product decision for a corporate records platform.

# 5. Design and user experience

I suggest three main areas.

<box gap={3}>
  <row align="center" gap={3}>
    <AsyncImage query="minimal professional corporate SaaS search dashboard clean white navy typography search input interface" aspectRatio="5:4" maxWidth="116px"/>
    <box flex="1" gap={1}>
      **01. Search landing area**

      Large search heading, one clear search input, examples and quick guidance.
    </box>
  </row>
  <divider color="subtle"/>
  <row align="center" gap={3}>
    <AsyncImage query="minimal enterprise data table dashboard interface company records filters clean white UI" aspectRatio="5:4" maxWidth="116px"/>
    <box flex="1" gap={1}>
      **02. Search results**

      Company name, CIN, state, status and company type. Filters above results.
    </box>
  </row>
  <divider color="subtle"/>
  <row align="center" gap={3}>
    <AsyncImage query="minimal SaaS dashboard empty search results state illustration typography suggestions clean interface" aspectRatio="5:4" maxWidth="116px"/>
    <box flex="1" gap={1}>
      **03. Empty and error states**

      Helpful suggestions instead of a blank screen when nothing matches.
    </box>
  </row>
</box>

### Important edge cases to test

| Input | Expected behaviour |
|---|---|
| Empty input | Show all companies or a useful initial state |
| Misspelled name | Find the closest relevant match |
| Old company name | Show current record |
| Exact CIN | Show the exact company first |
| Random text | Show helpful no-results message |
| Very long input | Handle safely without breaking |
| State + status | Apply both filters together |
| No matching filters | Explain that filters can be cleared |

---

# 6. Our execution plan

I recommend finishing the actual product in approximately 5–6 focused hours, with additional time reserved for documentation, deployment and the video.

<box border radius="lg" padding={3} gap={3}>
  <title size="lg">Development roadmap</title>
  <list connector="solid" marker="number" gap={3}>
    <list-item>
      **Phase 1 — Dataset inspection**

      <badge color="info">30 minutes</badge>

      - Download CSV.
      - Inspect all column names.
      - Understand old-name representation.
      - Check missing values and duplicate CINs.
      - Identify status and state formats.
    </list-item>
    <list-item>
      **Phase 2 — Project setup and architecture**

      <badge color="info">30 minutes</badge>

      - Create React + Vite + TypeScript project.
      - Install dependencies.
      - Set up CSV loading.
      - Define company data types.
      - Implement normalization.
    </list-item>
    <list-item>
      **Phase 3 — Search engine**

      <badge color="info">60 minutes</badge>

      - Configure Fuse.js.
      - Implement weighted search.
      - Add exact CIN matching.
      - Add old-name matching.
      - Implement state and status filters.
    </list-item>
    <list-item>
      **Phase 4 — UI development**

      <badge color="info">90 minutes</badge>

      - Build landing/search section.
      - Build results table.
      - Add filters and status indicators.
      - Add empty and error states.
      - Implement mobile responsiveness.
    </list-item>
    <list-item>
      **Phase 5 — Testing and refinement**

      <badge color="info">45 minutes</badge>

      - Test misspellings.
      - Test similar company names.
      - Test old names and CIN.
      - Test edge cases.
      - Fix bugs and polish design.
    </list-item>
    <list-item>
      **Phase 6 — Deployment and submission**

      <badge color="success">45–60 minutes</badge>

      - Push code to public GitHub.
      - Deploy on Vercel.
      - Verify public link.
      - Save actual AI chat exports.
      - Record the demonstration video.
      - Submit all deliverables.
    </list-item>
  </list>
</box>

# 7. AI usage strategy — very important (35 points)

This is where we can differentiate ourselves.

We should use AI as an engineering assistant, not simply ask it to generate the entire application.

Our workflow should have five stages:

| Stage | What we ask AI to do |
|---|---|
| Understand | Analyse the dataset and requirements |
| Architect | Recommend search architecture and data structures |
| Implement | Build individual features |
| Review | Identify bugs, weak assumptions and edge cases |
| Validate | Test search accuracy and verify results against CSV |

**We should deliberately challenge AI outputs.**

For example:
- Ask AI to implement fuzzy search.
- Test it with real company names.
- Identify cases where the wrong company ranks first.
- Ask AI to investigate why.
- Improve ranking and test again.

Keep those conversations. The company wants to see your actual decision-making, including mistakes and corrections.

Create this folder in GitHub:

```text
ai-chats/
  01-requirement-analysis.md
  02-architecture.md
  03-search-implementation.md
  04-ui-development.md
  05-testing-and-debugging.md
```

These are suggested organization names, not substitutes for actual exported conversations. Export the complete chats, including your prompts and AI responses, using the requested extension. Include the share links as well.

# 8. Final GitHub structure

Our target repository should look something like this:

```text
filesure-company-search/
│
├── ai-chats/
│   ├── actual-chat-exports.md
│
├── public/
│   └── companies.csv
│
├── src/
│   ├── components/
│   │   ├── SearchBar.tsx
│   │   ├── CompanyTable.tsx
│   │   ├── FilterPanel.tsx
│   │   └── EmptyState.tsx
│   │
│   ├── utils/
│   │   ├── search.ts
│   │   ├── normalize.ts
│   │   └── csvParser.ts
│   │
│   ├── types/
│   │   └── company.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── README.md
├── package.json
└── ...
```

# 9. Five-minute video preparation

Don't memorize a script. Prepare these talking points:

1. What problem does FileSure solve?
2. Demonstrate a normal company search.
3. Demonstrate a misspelled company name.
4. Demonstrate an old-name search.
5. Show how CIN search and filters work.
6. Explain the flow from CSV to Fuse.js to results.
7. Explain one genuine AI mistake you identified and fixed.
8. Explain one architectural decision you made and why.

The AI mistake must be real and demonstrated from your development experience.

# 10. Submission checklist

{@body const tasks = ["Inspect the actual 600-company CSV","Build functional search and filtering","Test spelling mistakes and old names","Test similar company names and CIN","Complete responsive UI","Verify empty, invalid and long inputs","Push all source code to public GitHub","Deploy and test public Vercel URL","Export complete AI conversations into ai-chats/","Add AI conversation share links","Record 5-minute demonstration video","Submit everything before the deadline"]}
{@body const [done,setDone] = DIL.useState([])}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Submission progress**
    <title size="xl" color="success" tabularNums>{done.length}/{tasks.length}</title>
  </row>
  <box background="surface-tertiary" height="8px" radius="full" clip>
    <box background="#16A34A" height="8px" radius="full" width={`${done.length/tasks.length*100}%`}/>
  </box>
  {#each tasks as task,i}
    <checkbox key={i} checked={done.includes(i)} onChange={v=>setDone(old=>v?[...old,i]:old.filter(x=>x!==i))}>{task}</checkbox>
  {/each}
</box>

---

# 11. Let's start — Phase 1

I want to follow one rule throughout this project:

**We will not build anything based on assumptions about the dataset.**

I tried accessing the CSV through the available retrieval route, but it wasn't accessible. Please download it directly from the assignment:

<Link url="https://careers.filesure.in/public/data/companies.csv" title="Download FileSure company dataset (CSV)"/>.

Then upload the CSV here.

Our first step together will be to inspect:
- Exact column names and data types.
- How previous company names are stored.
- How many records have missing values.
- Whether company numbers are unique.
- How state and company status are represented.

After that, we'll build the application step by step, verify each feature and push only working code.

**My target:** A polished, reliable project that you can confidently explain and modify yourself in the live interview.

We should prioritize functionality and correctness first, then visual polish. Let's get the dataset right before writing code.

---

## Human (12/30/2026, 11:41:59 PM):

is this plan good?
give me detailed prompts for claude step by step

---

## ChatGPT (12/30/2026, 11:42:03 PM):

Yes. The plan is good, but I want to make one important improvement: **we should make the project engineering-focused, not overcomplicate it with unnecessary features.**

FileSure is explicitly evaluating your ability to steer AI, understand architecture, identify mistakes and validate the final product.

I recommend using **Claude Code** for implementation, with Claude Sonnet or the strongest coding model available to you. It can inspect your project files, create components, run commands and help debug issues.

We'll work in controlled stages. Don't give Claude one giant prompt asking it to build everything. That makes it harder to identify mistakes and demonstrate your own decisions.

## Our final technical decisions

| Area | Decision |
|---|---|
| Framework | React + Vite |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Search | Fuse.js |
| CSV processing | PapaParse |
| Icons | Lucide React |
| Deployment | Vercel |
| Repository | GitHub |

**One change from the earlier plan:** We should use a proper ranked search strategy combining exact CIN matches, normalized names and fuzzy matching. Don't rely on Fuse.js alone for every search type.

## How to use these prompts

1. Create a project folder on your laptop.
2. Open it in VS Code and start Claude Code.
3. Download the original CSV into the project.
4. Give Claude the prompts below one by one.
5. Review and run the application after each major stage.
6. Keep your complete AI conversations exported.

Don't move to the next stage until the previous one works.

---

# Claude prompt sequence

## Prompt 1 — Understand the assignment and inspect the dataset

<badge color="success">Start here · Do not write code yet</badge>

Paste this first, with the CSV available in your project folder.

<WritingBlock id="73101" variant="standard">I am building a take-home assignment for FileSure (filesure.in).

The task is to build a company search application over a dataset of 600 fictional Indian companies.

The application must:
1. Search companies by current registered name.
2. Search by previous/old company names.
3. Search by CIN/company number.
4. Handle spelling mistakes and partial matches.
5. Filter by state and company status.
6. Clearly communicate when no results are found and suggest what users can try next.

The target users are CAs, lawyers and business owners. The application should look like a professional product that could be launched on FileSure tomorrow.

TECH STACK:
- React
- Vite
- TypeScript
- Tailwind CSS
- Fuse.js
- PapaParse
- Lucide React

IMPORTANT INSTRUCTIONS:

For now, DO NOT write any code.

First inspect the actual companies.csv file in the project directory.

I want you to:
1. Identify every CSV column and its data type.
2. Show me 5 representative records.
3. Explain how old company names are represented.
4. Identify missing or malformed values.
5. Check whether CIN/company numbers are unique.
6. Identify unique company statuses and states.
7. Identify duplicate records.
8. Highlight any data quality issues that could affect search.

Do not assume column names or invent data.

Based on the actual dataset, recommend the most suitable search architecture.

Also identify potential edge cases and explain how you would handle them.

Present your findings in a structured report. Wait for my approval before implementing anything.</WritingBlock>

**What we want from this stage:** Understand the dataset before making architectural decisions.

## Prompt 2 — Design the architecture

<WritingBlock id="73102" variant="standard">Based on your actual CSV inspection and the FileSure assignment, design the application architecture.

I want a lightweight, maintainable frontend application. Since the dataset contains only 600 records, avoid unnecessary backend infrastructure, databases and external APIs.

Design the following:

1. CSV loading and parsing strategy.
2. TypeScript interface for a company record, based on the actual CSV schema.
3. Data normalization strategy.
4. Search architecture.
5. Exact CIN matching and partial CIN matching.
6. Fuzzy matching for current and previous company names.
7. Search relevance ranking.
8. State and status filtering.
9. Empty, loading and error states.
10. Performance and responsive design considerations.

IMPORTANT SEARCH REQUIREMENTS:

- Exact CIN matches must rank above fuzzy matches.
- Current company names should receive strong relevance weight.
- Previous company names must also be searchable.
- Normalize case, extra spaces and common punctuation.
- Avoid false positives between similar company names.
- Do not silently discard relevant records.
- Explain how you will handle ambiguous results.

Use Fuse.js where appropriate, but don't force all search types into one fuzzy-search configuration.

Give me the proposed folder structure, component responsibilities and data flow.

Explain why you selected this architecture and what alternatives you rejected.

Do not start implementation yet. Wait for my approval.</WritingBlock>

**What we want:** Be able to explain your architecture confidently in the interview.

## Prompt 3 — Set up the project

<WritingBlock id="73103" variant="standard">Now implement the approved project setup.

Create a React + Vite + TypeScript application.

Use:
- Tailwind CSS
- Fuse.js
- PapaParse
- Lucide React

Requirements:

1. Create a clean and maintainable folder structure.
2. Configure Tailwind correctly for the installed version.
3. Add the original companies.csv to the appropriate public data location.
4. Create TypeScript types using the actual CSV columns.
5. Create a dedicated CSV parsing utility.
6. Implement data loading and basic validation.
7. Handle missing or malformed CSV values safely.
8. Show an appropriate loading state.
9. Show a useful error state if the CSV cannot load.
10. Ensure all 600 records can be loaded without silently dropping data.

Do not modify the original dataset.

Keep components modular and avoid putting all application logic in App.tsx.

After implementation:
- Run the application.
- Check the browser console.
- Fix all TypeScript errors.
- Confirm the CSV loads successfully.
- Report the files created and explain the implementation.

Do not proceed to search implementation yet.</WritingBlock>

## Prompt 4 — Build the search engine

<badge color="success">Most important technical stage</badge>

<WritingBlock id="73104" variant="standard">Implement the complete company search engine using the architecture we approved.

This is the most important functional part of the assignment.

Use Fuse.js for typo-tolerant and partial name searching, alongside dedicated exact and prefix matching logic for company numbers.

FUNCTIONAL REQUIREMENTS:

1. Search by current registered company name.
2. Search by previous company names.
3. Search by exact CIN.
4. Search by partial CIN.
5. Handle spelling mistakes.
6. Handle different letter cases.
7. Handle extra spaces and punctuation.
8. Support partial words and multiple-word queries.
9. Rank results according to relevance.
10. Support state filtering.
11. Support company status filtering.
12. Allow state and status filters to work together.

SEARCH PRIORITY:

- Exact CIN match: highest priority.
- Exact current company name: very high priority.
- Exact previous company name: very high priority.
- Partial current name: high priority.
- Partial previous name: high priority.
- Fuzzy name matches: ranked according to similarity.

Do not use arbitrary scoring without explaining the rationale.

OLD NAME HANDLING:

If a user searches using an old company name:
- Return the corresponding current company record.
- Display its current registered name.
- Clearly indicate that the match came from a previous name.
- Show the matching previous name where possible.

FILTERING:

- Filters should apply to the search results.
- Both filters should work simultaneously.
- Clearing filters should restore the correct results.
- Filter options should be generated from the actual dataset.

EDGE CASES:

- Empty input.
- Whitespace-only input.
- Random unrelated text.
- Very long input.
- Special characters.
- Similar company names.
- No results.
- Duplicate-looking records.

Write clean, testable functions. Separate normalization, ranking, filtering and search logic.

After implementation, explain the search algorithm with one actual record from the CSV. Do not invent a demonstration company.</WritingBlock>

## Prompt 5 — Build the UI

<badge color="info">Presentation and design stage</badge>

<WritingBlock id="73105" variant="standard">Now build the complete FileSure company search interface using the implemented search engine.

DESIGN DIRECTION:

I want a premium, minimal corporate SaaS interface.

The product should feel trustworthy, professional and modern. Its users are chartered accountants, lawyers, finance professionals and business owners.

VISUAL STYLE:
- Clean off-white or white background.
- Deep navy typography.
- Subtle blue accent colour.
- Professional typography.
- Consistent spacing.
- Subtle borders and shadows.
- Minimal animations.
- Clear visual hierarchy.
- Lucide icons.
- No excessive gradients.
- No unnecessary decorative illustrations.

LAYOUT:

1. Header:
   - FileSure branding.
   - Navigation kept minimal.
   - Responsive mobile navigation.

2. Hero section:
   - Heading: "Find the right company."
   - Supporting text explaining company search.
   - Large search input.
   - Search icon and clear button.
   - Helpful example queries.

3. Filters:
   - State dropdown.
   - Company status dropdown.
   - Clear all filters action.

4. Results:
   - Results count.
   - Company name.
   - CIN/company number.
   - State.
   - Company status.
   - Company type, if available in the dataset.
   - Previous-name match indicator.
   - Clear visual distinction between similar companies.

5. Empty state:
   - Friendly no-results message.
   - Suggest trying a shorter name.
   - Suggest checking spelling.
   - Allow clearing filters.

6. Loading and error states.

IMPORTANT:

- Connect all UI components to the actual search logic.
- Do not use hardcoded company records.
- Do not create fake search results.
- Avoid unnecessary cards when a clean table is more appropriate.
- Make the interface responsive on mobile, tablet and desktop.
- Ensure long company names and CINs do not break the layout.
- Ensure the interface is accessible and keyboard-friendly.

Make the first-time experience intuitive without requiring instructions.

After implementation, run the application and inspect the actual interface. Identify and fix visual inconsistencies.</WritingBlock>

## Prompt 6 — Testing and quality assurance

<badge color="success">Do not skip this stage</badge>

<WritingBlock id="73106" variant="standard">Act as a senior QA engineer reviewing this FileSure company search application.

Do not assume the application works just because it compiles.

Perform a structured audit of the complete implementation.

TEST THE FOLLOWING:

1. Exact company name searches.
2. Misspelled company names.
3. Partial company names.
4. Previous company name searches.
5. Exact CIN searches.
6. Partial CIN searches.
7. Similar company names.
8. State filtering.
9. Status filtering.
10. Combined state and status filtering.
11. Clearing filters.
12. Empty input.
13. Whitespace-only input.
14. Random unrelated input.
15. Extremely long input.
16. Special characters.
17. Missing CSV values.
18. CSV loading failures.
19. Mobile responsiveness.
20. Keyboard accessibility.

IMPORTANT VALIDATION:

Use actual records from companies.csv.

For every test:
- Record the search input.
- Identify the expected company or expected result behaviour.
- Identify the actual returned results.
- Check whether the ranking is sensible.
- Flag false positives and false negatives.

Pay special attention to similar company names and previous-name matching.

Add automated tests for the search engine and important edge cases.

Do not claim that a test passed unless you actually executed it.

Fix any bugs you identify.

Finally, provide:
- Test results.
- Known limitations.
- Remaining issues.
- Suggestions for the highest-impact improvements.

Do not inflate accuracy metrics or claim perfect search performance.</WritingBlock>

## Prompt 7 — Independent code review and AI mistake analysis

This prompt is particularly valuable for the AI steering assessment.

<WritingBlock id="73107" variant="standard">Now review the entire project as an independent senior software engineer.

Assume that the first implementation may contain mistakes.

Inspect the actual source code, not just your previous explanations.

Look for:

1. Incorrect search ranking.
2. Old-name matching errors.
3. False positives between similar companies.
4. Incorrect CIN matching.
5. CSV parsing issues.
6. TypeScript problems.
7. Unnecessary complexity.
8. Performance problems.
9. Responsive UI issues.
10. Accessibility issues.
11. Poor error handling.
12. Unused code and dependencies.

Identify at least three genuine weaknesses or potential failure cases.

For each issue:
- Explain the problem.
- Show the relevant code or behaviour.
- Explain its impact.
- Recommend a correction.
- Implement the correction where appropriate.
- Retest the affected functionality.

Also identify one decision in the current implementation that you would change if this were a production application.

IMPORTANT:
Do not invent mistakes for demonstration purposes. If you cannot find three actual defects, distinguish confirmed defects from potential risks.

I want to understand what was wrong, why it happened and how it was fixed.</WritingBlock>

## Prompt 8 — Final deployment and GitHub readiness

<WritingBlock id="73108" variant="standard">Prepare the FileSure company search application for public deployment.

DEPLOYMENT TARGET:
Vercel.

GITHUB REQUIREMENTS:

- Ensure the project is structured correctly.
- Ensure package.json contains the required scripts.
- Ensure the original dataset is included.
- Ensure no secrets or private credentials are committed.
- Ensure the repository contains all required source files.
- Add a suitable .gitignore.

README.md SHOULD INCLUDE:

1. Project overview.
2. Problem statement.
3. Features.
4. Technology stack.
5. Architecture and data flow.
6. Search algorithm and ranking strategy.
7. CSV data handling.
8. Installation instructions.
9. Local development instructions.
10. Testing instructions.
11. Deployment instructions.
12. Known limitations.

DEPLOYMENT VALIDATION:

- Run the production build.
- Fix build errors.
- Verify that the CSV loads correctly in the production environment.
- Verify direct access to the deployed page.
- Verify mobile responsiveness.
- Test at least one exact search, one typo search and one old-name search using actual records.

Do not claim deployment is successful until the live URL has actually been tested.

Do not push code or make GitHub changes without my approval.

Finally, give me a submission checklist containing:
- Public live URL.
- Public GitHub URL.
- Required AI chat exports.
- AI chat share links.
- Video recording.
- Submission form.</WritingBlock>

---

# 12. Additional prompt: Prepare for the live interview

Once the application is complete, use this prompt to test your understanding.

<WritingBlock id="73109" variant="standard">I have completed my FileSure company search take-home assignment.

Act as a technical interviewer evaluating me for an engineering role.

I want you to assess whether I genuinely understand the application I built.

Ask me questions one at a time about:

1. Overall architecture.
2. React component structure.
3. TypeScript interfaces.
4. CSV parsing.
5. Data normalization.
6. Fuse.js and fuzzy matching.
7. Search ranking.
8. CIN matching.
9. Previous company names.
10. Filtering logic.
11. Edge cases.
12. Performance.
13. Testing strategy.
14. Deployment.
15. AI-assisted development decisions.

Also give me practical live-change tasks such as:
- Change the search ranking.
- Add another filter.
- Improve typo tolerance.
- Change the result layout.
- Handle a new edge case.

Do not immediately give me the answers. Let me attempt each question first, then evaluate my answer and explain what I missed.

Keep the difficulty appropriate for an early-career software engineering candidate.</WritingBlock>

---

# 13. My execution advice

There are three things I particularly want you to focus on.

**1. Don't blindly accept Claude's implementation.**

Whenever it generates code, ask it to explain the logic and then verify that logic yourself. Especially the search-ranking mechanism.

**2. Preserve actual AI conversations.**

Export your full conversations as Markdown files into `ai-chats/`. Do this throughout development, not at the end. The company explicitly says missing AI chats mean the project won't be reviewed.

**3. Don't sacrifice functionality for visual design.**

A beautiful search page that returns the wrong company will score poorly. First make search reliable, then polish the interface.

## Your immediate next step

<box border radius="lg" padding={3} gap={3}>
  <row align="center" gap={2}>
    <icon name="clock" color="success" size="xl"/>
    **Deadline reminder**
  </row>
  <title size="2xl" color="success">31 December · 11:59 PM IST</title>
  <text color="secondary" size="xs">As specified in the assignment. The current date is 30 December.</text>
  <divider color="subtle"/>
  **Start with these three actions:**
  1. Download `companies.csv`.
  2. Create the project folder and open Claude Code.
  3. Paste Prompt 1 and share Claude's dataset analysis here.
</box>

I'll help you review Claude's decisions at each stage, particularly the search algorithm, edge cases and architecture. We want you to be able to explain every important decision without depending on Claude during the live interview.

---

## Human (12/30/2026, 11:49:57 PM):

see as claude code is paid am using chat version of claude so how to do there?
also which other ai i can use?

---

## ChatGPT (12/30/2026, 11:49:50 PM):

Oh, then let's change our workflow. **You do not need Claude Code or a paid subscription to complete this assignment.** We can build the entire project using browser-based AI tools and your local VS Code.

In fact, I recommend using multiple AI assistants for different jobs rather than depending on one model for everything.

# 1. Best AI tools for this assignment

Here is what I would choose:

<box gap={3}>
  <row align=start gap={3}>
    <AsyncImage query="Anthropic Claude AI logo" aspectRatio="1:1" maxWidth="56px" fit="contain"/>
    <box flex="1" gap={1}>
      **<Entity value="Claude" category="software" disambig="Anthropic AI assistant"/> — Primary developer**

      <badge color="success">Use this first</badge>
      - Analyse your CSV.
      - Design architecture.
      - Generate React components.
      - Debug code through uploaded files.
      - Create downloadable code artifacts.

      <Link url="https://claude.ai/" title="Open Claude"/>
      <text color="secondary" size="xs">Claude chat supports file uploads and code/file creation, although it does not automatically edit your local VS Code files.</text> <Cite refs={["turn838316search6","turn838316search9"]}/>
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="OpenAI ChatGPT logo" aspectRatio="1:1" maxWidth="56px" fit="contain"/>
    <box flex="1" gap={1}>
      **<Entity value="ChatGPT" category="software" disambig="OpenAI AI assistant"/> — Architecture and code reviewer**

      - Review Claude's code.
      - Identify search logic errors.
      - Help with debugging.
      - Generate test cases.
      - Prepare you for the technical interview.

      <Link url="https://chatgpt.com/" title="Open ChatGPT"/>

      You can also explore Codex, which has limited trial access on Free plans. <Cite refs={["turn838316search1","turn838316search2"]}/>
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="Google Gemini AI logo" aspectRatio="1:1" maxWidth="56px" fit="contain"/>
    <box flex="1" gap={1}>
      **<Entity value="Google Gemini" category="software" disambig="Google AI assistant"/> — Alternative developer**

      - Generate React components.
      - Review UI.
      - Help debug JavaScript and TypeScript.
      - Use Google AI Studio Build mode for app generation.

      <Link url="https://aistudio.google.com/" title="Google AI Studio"/>

      AI Studio supports editing and exporting project source code. <Cite refs={["turn838316search7","turn838316search15"]}/>
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="Cursor AI code editor logo" aspectRatio="1:1" maxWidth="56px" fit="contain"/>
    <box flex="1" gap={1}>
      **<Entity value="Cursor" category="software" disambig="AI-powered code editor"/> — Optional coding environment**

      - Work with local files.
      - Get code suggestions.
      - Edit multiple files.
      - Debug directly in your project.

      <Link url="https://cursor.com/" title="Cursor"/>
      <text color="secondary" size="xs">Check the current free usage limits before relying on it.</text>
    </box>
  </row>
</box>

# 2. My recommended combination

<box border radius="xl" padding={3} gap={3}>
  <title size="lg">Our AI development team</title>
  <box gap={1}>
    <row align="center" justify="between">
      **Claude**
      <badge color="success">Primary</badge>
    </row>
    Main code generation, architecture and implementation.
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    <row align="center" justify="between">
      **ChatGPT**
      <badge color="info">Reviewer</badge>
    </row>
    Independent code review, testing strategy and debugging.
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    <row align="center" justify="between">
      **VS Code**
      <badge>Execution</badge>
    </row>
    Your actual development environment to create, edit and run files.
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    **GitHub + Vercel**

    Version control and deployment.
  </box>
</box>

This is sufficient. You don't need to pay for another AI subscription just for this assignment.

# 3. How to work with Claude Chat without Claude Code

This is the important part.

Claude Chat is different from Claude Code:

| Claude Code | Claude Chat |
|---|---|
| Can work in your local project | Works through conversation |
| Can edit files directly | You copy/download generated files |
| Can run terminal commands | You run commands in VS Code |
| Can inspect your local project | You upload files or connect GitHub |

We'll use the second workflow.

<box border radius="lg" padding={3} gap={2}>
  **Our actual development workflow**
  <list connector="solid" marker="number" gap={2}>
    <list-item>Ask Claude to analyse the CSV.</list-item>
    <list-item>Ask Claude to generate the project structure and code.</list-item>
    <list-item>Download or copy the generated files into VS Code.</list-item>
    <list-item>Run the project locally using the VS Code terminal.</list-item>
    <list-item>Share errors and relevant source files with Claude.</list-item>
    <list-item>Use ChatGPT to independently review the code.</list-item>
    <list-item>Apply fixes, test and commit to GitHub.</list-item>
  </list>
</box>

## 4. How to give Claude prompts now

We need to modify the earlier prompts slightly because Claude cannot automatically access your local folder.

### Step 1 — Start a Claude Project

1. Open <Link url="https://claude.ai/" title="Claude"/>.
2. Create a new Project named `FileSure Company Search`.
3. Upload the original `companies.csv`.
4. Start a conversation inside that project.
5. Paste the first prompt below.

### Prompt A — Dataset analysis

<WritingBlock id="73110" variant="standard">I am building a company search application for the FileSure take-home assignment.

I have uploaded the original companies.csv file.

First, analyse the actual dataset thoroughly. Do not write code yet.

Identify:
1. All columns and their meanings.
2. Five representative records.
3. How previous company names are stored.
4. Missing values and duplicate records.
5. Whether CINs are unique.
6. Available states and company statuses.
7. Data quality issues.

Recommend the best search architecture for this dataset.

Do not assume any column names. Base every conclusion on the uploaded file.

Wait for my approval before implementation.</WritingBlock>

### Step 2 — Generate the project files

After reviewing its analysis, ask:

<WritingBlock id="73111" variant="standard">Now let's start implementation.

I am using VS Code locally, not Claude Code.

Generate a complete React + Vite + TypeScript project using Tailwind CSS, Fuse.js, PapaParse and Lucide React.

I need you to work in small stages.

First provide:
1. Project folder structure.
2. package.json.
3. TypeScript types based on the actual CSV.
4. CSV parsing utility.
5. Data normalization utility.

For every file:
- Give its exact filename and folder location.
- Provide the complete code, not snippets.
- Include all required imports.
- Avoid placeholders and missing implementations.

I will manually create these files in VS Code and run the application.

Do not generate the entire application in one response. Wait for me to confirm that this stage works before proceeding.</WritingBlock>

### Step 3 — Continue feature by feature

Use your earlier Prompts 4–8, but add this instruction at the beginning of each:

<WritingBlock id="73112" variant="standard">Remember that I am working through Claude Chat and VS Code, not Claude Code.

You cannot directly modify my local files.

Please provide complete replacement code for every file you change, along with its exact file path.

Do not assume that previous code has been implemented unless I have confirmed it.

Before generating code, explain what you are changing and why.

After generating code, provide the exact terminal commands I should execute and the expected behaviour.

Wait for my test results before moving forward.</WritingBlock>

This will prevent Claude from repeatedly giving you incomplete snippets.

---

# 5. Use ChatGPT as your independent reviewer

After Claude generates the search engine, bring the relevant files here.

For example, upload:
- `search.ts`
- `normalize.ts`
- `company.ts`
- `csvParser.ts`

Then use this prompt:

<WritingBlock id="73113" variant="standard">Act as an independent senior engineer reviewing code generated by another AI assistant.

This is for a company search application using React, TypeScript and Fuse.js.

Review the uploaded source files.

Focus on:
1. Search ranking correctness.
2. Exact and partial CIN matching.
3. Previous company name matching.
4. False positives between similar company names.
5. Data normalization.
6. Type safety.
7. Edge cases and performance.

Do not rewrite everything unnecessarily.

Identify actual bugs, explain why they matter and provide precise corrections.

Be critical. Do not approve code just because it looks correct.</WritingBlock>

This gives us a useful second opinion instead of accepting Claude's first answer.

# 6. An alternative: try Codex

Since you're already using ChatGPT Free, I would also try <Entity value="OpenAI Codex" category="software" disambig="AI coding agent"/>.

<Link url="https://chatgpt.com/codex" title="Open Codex"/>

It has limited trial access on Free plans. You can explore its IDE extension, CLI or desktop app. Availability and usage limits can vary. <Cite refs={["turn838316search1","turn838316search2"]}/>

If it works with your account, it can be useful for directly editing your local files. You don't need to depend on it, though.

---

# 7. My final recommendation

| Tool | What I want you to use it for |
|---|---|
| Claude Chat | Main implementation |
| ChatGPT | Code review and debugging |
| VS Code | Actual coding and execution |
| GitHub | Repository |
| Vercel | Deployment |

**One important submission point:** Keep the Claude and ChatGPT conversations separate and export both complete histories into `ai-chats/`. Don't combine or rewrite them. The assessment specifically asks for unedited AI conversations.

## Let's begin with one thing.

Have you already downloaded the `companies.csv` file?

If yes, upload it here and to Claude. We'll inspect the dataset first, then decide the exact implementation based on its real structure.

---

## Human (12/30/2026, 11:53:36 PM):

see during submission we also have to submit the chats or convo with all ai even with you too so we will also start a new chat give me the starting 

and i will use above phase prompts to claude okay>/

---

## ChatGPT (12/30/2026, 11:53:29 PM):

Yes! That's exactly what we should do. We'll maintain separate, genuine AI conversations for Claude and ChatGPT, and preserve both for submission.

You can use the phase-wise prompts we prepared for Claude. For ChatGPT, start a **new conversation dedicated entirely to the FileSure assignment**.

## 1. Starting prompt for your new ChatGPT conversation

Copy and paste this as your first message:

<WritingBlock id="84201" variant="standard">I am working on a take-home assignment for FileSure (filesure.in), and I want you to act as my technical mentor, software architect and independent code reviewer throughout the project.

PROJECT OBJECTIVE:

Build a professional company search application using a dataset of 600 fictional Indian companies.

The application must:
- Search by registered company name.
- Search by previous/old company names.
- Search by CIN/company number.
- Handle spelling mistakes and partial matches.
- Filter by state and company status.
- Display relevant company information.
- Provide helpful empty states and search suggestions.

TARGET USERS:
Chartered Accountants, lawyers, finance professionals and business owners.

PLANNED TECHNOLOGY:
- React
- Vite
- TypeScript
- Tailwind CSS
- Fuse.js
- PapaParse
- Lucide React
- GitHub
- Vercel

MY DEVELOPMENT WORKFLOW:

I am using Claude Chat (free version) as my primary AI development assistant. I will manually create and edit files in VS Code.

I will use ChatGPT as an independent technical reviewer and mentor.

YOUR RESPONSIBILITIES:

1. Help me understand the assignment and dataset.
2. Review the architecture proposed by Claude.
3. Critically evaluate the search implementation.
4. Identify bugs, edge cases and incorrect assumptions.
5. Review the React components and TypeScript code.
6. Help debug errors using actual error messages.
7. Evaluate the UI and user experience.
8. Help design meaningful test cases.
9. Review the final application before deployment.
10. Prepare me for the technical interview and live coding round.

IMPORTANT RULES:

- Be technically critical, not blindly supportive.
- Do not invent dataset fields, company records or test results.
- Do not claim that something works without verification.
- Do not rewrite working code unnecessarily.
- Explain technical concepts in simple language so I can confidently explain them in an interview.
- When suggesting code changes, provide complete replacement code and exact filenames.
- Keep the implementation lightweight and appropriate for a 3-hour take-home assignment.
- Prioritize search accuracy, maintainability and user experience over unnecessary complexity.
- Challenge Claude's decisions whenever you identify a better approach.

I will share the original CSV, Claude's architectural decisions, source code and test results as we progress.

Start by understanding the assignment. Do not generate the entire application immediately. Work with me step by step.

Our goal is to produce a reliable, polished application that I genuinely understand and can modify independently during a live interview.</WritingBlock>

## 2. How we'll maintain both AI conversations

| Conversation | Purpose | Submission |
|---|---|---|
| Claude – FileSure | Main development and implementation | Full Markdown export |
| ChatGPT – FileSure | Architecture review, debugging and validation | Full Markdown export |

Save them in:

```text
ai-chats/
├── claude-filesure.md
└── chatgpt-filesure.md
```

Also include the actual share links in your submission.

## 3. Our working rules

- Don't hide mistakes made by either AI.
- Don't fabricate an AI mistake just to impress the evaluator.
- Keep your original prompts and follow-up questions.
- Export conversations without editing their contents.
- You should understand and personally verify the final code.

<badge color="success">Ready to start</badge>

**My suggestion:** Start the new ChatGPT conversation using the prompt above, and start Claude with Prompt 1 from our previous plan.

We'll use Claude to build and ChatGPT to challenge and validate. That's a much stronger workflow than blindly accepting code from one AI.

---

## Human (12/31/2026, 12:15:50 AM):

# Requirements

## Software
- Node.js 20.19+ (20.x) or 22.12+
- npm (included with Node.js)
- A modern web browser

## Runtime packages
- react, react-dom: user interface
- papaparse: CSV parsing
- lucide-react: icons
- fuse.js: typo-tolerant search (used from stage 2)

## Development packages
- vite, @vitejs/plugin-react: dev server and build
- typescript and @types packages: type checking
- tailwindcss, @tailwindcss/vite: styling

Version ranges are listed in package.json.

## Data
- public/companies.csv (the original file, unmodified)

give me commit comands and what to add in gitignore?

---

## ChatGPT (12/31/2026, 12:15:42 AM):

Here are the commands and `.gitignore` for your FileSure project.

## 1. Create `.gitignore`

Create a file named `.gitignore` in the project root and add:

<CodeBlock language="gitignore" editable>
# Dependencies
node_modules/

# Build output
dist/
build/

# Environment variables and secrets
.env
.env.*
!.env.example

# Logs
npm-debug.log*
yarn-debug.log*
pnpm-debug.log*

# Editor files
.vscode/*
!.vscode/extensions.json
.idea/

# OS files
.DS_Store
Thumbs.db

# Test coverage
coverage/

# Temporary files
*.tmp
*.temp
</CodeBlock>

**Important:** Do not add `public/companies.csv` or `ai-chats/` to `.gitignore`. Both are required for submission.

## 2. Git commands

Open the VS Code terminal in your project root.

**Initialize Git:**

```bash
git init
```

**Check files:**

```bash
git status
```

**Add files:**

```bash
git add .
```

**Create your first commit:**

```bash
git commit -m "chore: initialize FileSure company search project"
```

## 3. Connect GitHub

First create an empty public repository on GitHub named:

`filesure-company-search`

Then execute:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/filesure-company-search.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## 4. Commands for future commits

Whenever you make changes and verify that they work:

```bash
git status
git add .
git commit -m "feat: implement company search"
git push
```

Use meaningful commit messages:

| Work | Commit message |
|---|---|
| Project setup | `chore: initialize project` |
| CSV processing | `feat: add CSV data loading` |
| Search engine | `feat: implement fuzzy search` |
| Filters | `feat: add state and status filters` |
| UI | `feat: build responsive search interface` |
| Testing | `test: add search edge case tests` |
| Bug fixes | `fix: improve company search ranking` |
| Documentation | `docs: update project README` |

**One important check:** Before every push, run:

```bash
npm run build
```

Only push after the production build succeeds. Also verify that the original CSV is included in your GitHub repository.

---

## Human (12/31/2026, 10:28:11 AM):

### Done so far

| Stage        | What was done                                                                         |
| ------------ | ------------------------------------------------------------------------------------- |
| Analysis     | 600 companies, unique CINs, many repeated names, former names in one column           |
| 1. Data      | Project setup, types, CSV parser, name normalisation                                  |
| 2. Search    | Ranking by CIN, current name and former name, with typo fallback and filters; 8 tests |
| 3. Interface | Search screen, state filter, match labels, 20 results at a time                       |
| Redesign     | Table, status tabs with counts, CIN copy, capital in crore                            |

**Remaining**

- **README:** how to run it, your search and ranking decisions, data observations and limitations.
- **Final check:** a fresh `npm install`, tests and build before you submit.
- **Optional:** highlighting the matched words, which I left out to keep things simple.

Once the redesign works on your machine, I'd do the README next.

kindly check is it going good?

ammnd suggest what can be added?

---

## ChatGPT (12/31/2026, 10:28:04 AM):

Yes! You're going in the right direction. In fact, the progress looks quite good. You've already completed the most important parts: data handling, search logic and the main interface.

However, before submission, I want us to focus on **making the project reliable and production-ready rather than adding features just for the sake of adding them.**

## 1. My assessment of current progress

| Stage | Assessment | My recommendation |
|---|---|---|
| Dataset analysis | <badge color="success">Good</badge> | Preserve observations in README |
| Data processing | <badge color="success">Good</badge> | Verify missing-value handling |
| Search engine | <badge color="success">Good</badge> | Test similar company names |
| Filters | <badge color="success">Good</badge> | Verify combined filters |
| Interface | <badge color="success">Good</badge> | Check mobile responsiveness |
| Table redesign | <badge color="success">Good</badge> | Check readability and hierarchy |
| Automated tests | <badge color="warning">Needs attention</badge> | Expand beyond 8 tests |
| Documentation | <badge color="warning">Pending</badge> | Complete README |

One thing I particularly like is the decision to display 20 results at a time. It keeps the interface manageable.

Also, showing capital in crore and providing CIN copy functionality are useful details for the intended audience.

## 2. What I recommend adding

I would prioritize these five improvements.

<box gap={3}>
  <row align=start gap={3}>
    <AsyncImage query="enterprise SaaS search table highlighted matching text clean minimal interface" aspectRatio="5:4" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **1. Matched keyword highlighting**

      <badge color="success">High priority</badge>

      Highlight the words that matched the user's query.

      Example: Search `Infosys Technolgies` and visually identify the matching company-name portion.

      This improves transparency and helps users understand why a result appeared.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="minimal corporate search dashboard no results empty state suggestions interface" aspectRatio="5:4" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **2. Better no-results experience**

      <badge color="success">High priority</badge>

      Instead of simply showing "No results found", suggest:
      - Check spelling.
      - Try a shorter company name.
      - Search using CIN.
      - Clear active filters.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="professional corporate company search result table previous registered name badge interface" aspectRatio="5:4" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **3. Previous-name match explanation**

      <badge color="success">High priority</badge>

      Since former names are an important requirement, show something like:

      `Matched through former name: ABC Technologies Pvt Ltd`

      This is particularly valuable when two companies have similar names.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="responsive mobile enterprise data search results table UI" aspectRatio="5:4" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **4. Mobile responsiveness**

      <badge color="success">High priority</badge>

      Check that:
      - Search input fits the screen.
      - Filters stack properly.
      - Table doesn't break.
      - CIN copy button remains accessible.
      - Long company names wrap properly.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="minimal corporate search dashboard sorting pagination results count user interface" aspectRatio="5:4" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **5. Sorting and pagination clarity**

      <badge color="info">Optional</badge>

      Add clear result counts and previous/next pagination if not already present.

      Make sure pagination happens after filtering and ranking, not before.
    </box>
  </row>
</box>

## 3. One important technical concern

You mentioned that there are many repeated company names.

This is something I want us to investigate carefully.

For example, imagine:

- ABC Technologies Private Limited
- ABC Technologies Limited
- ABC Technologies LLP

Your search should not automatically assume that the first fuzzy match is the correct company.

**My recommendation:**

- Exact CIN should always win.
- Exact current company name should rank highly.
- Former-name matches should be clearly labelled.
- Similar names should remain visible as separate results.
- Never merge records just because their names look similar.

This is a particularly good point to discuss during your interview.

## 4. Prompt to give Claude for the final improvement review

Before asking Claude to implement anything else, give it this prompt:

<WritingBlock id="62381" variant="standard">The FileSure company search application is mostly implemented.

Completed:
- Dataset analysis of 600 companies.
- React, Vite and TypeScript setup.
- CSV parsing and normalization.
- Search by CIN, current company name and former company name.
- Fuzzy typo fallback.
- State and status filters.
- Eight automated tests.
- Search interface and table redesign.
- Status tabs with counts.
- CIN copy functionality.
- Capital displayed in crore.
- Results displayed 20 at a time.

Before making more changes, conduct a final product and engineering audit.

Pay particular attention to:

1. Whether similar company names are distinguishable.
2. Whether former-name matches are clearly explained.
3. Whether exact CIN matches always rank correctly.
4. Whether combined filters work correctly.
5. Whether pagination is applied after search and filtering.
6. Whether empty and invalid search inputs are handled properly.
7. Whether the UI works on mobile.
8. Whether long company names and CINs break the layout.
9. Whether search ranking has any false positives or false negatives.
10. Whether the application handles all 600 records.

Evaluate whether matched-keyword highlighting would materially improve usability.

Give me a list of:
- Confirmed bugs.
- Potential weaknesses.
- Recommended improvements.
- Features that should NOT be added because they introduce unnecessary complexity.

Do not immediately rewrite the application. First report your findings and wait for my approval.</WritingBlock>

## 5. Final submission priorities

Given the deadline, I would allocate your remaining effort like this:

| Priority | Task |
|---|---|
| 1 | Final search testing |
| 2 | Mobile responsiveness |
| 3 | README documentation |
| 4 | Fresh npm install, tests and build |
| 5 | GitHub and Vercel verification |
| 6 | AI chat exports |
| 7 | Demonstration video |

Remember, **the AI conversations and demonstration video are mandatory**, not optional.

---

## 6. Let me review the actual implementation

Your progress summary tells me what has been built, but I cannot yet verify whether the search ranking, UI or implementation is actually correct.

Please share these three things:

1. **GitHub repository link** – so I can review the source code and architecture.
2. **Screenshot of the current interface** – so I can evaluate the visual design.
3. **A few search examples** – particularly one misspelled name, one former-name search and two similar company names.

I'll then give you a proper engineering review, including what should be fixed before submission and what is already good enough to leave untouched.

My overall advice: don't turn a strong 3-hour assignment into an unnecessarily complicated product. **Correct search, clear results, good design and genuine understanding will matter much more than having 20 extra features.**

---


*Exported with [AI Chat Archive](https://aichatarchive.app) · Save your Claude & ChatGPT chats*
