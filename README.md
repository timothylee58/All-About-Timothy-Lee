# Timothy Lee — Midnight Mamak

Pull up a chair at a late-night Malaysian mamak. Choose a menu entry or tap its illustration to explore the portfolio.

![Timothy Lee’s printed menu, with teh tarik, roti canai and an LRT above the shoplots](docs/mamak/desktop.jpg)

| Object | Destination |
| --- | --- |
| Laptop | `/projects` prints a receipt for each build. Drag the bottom edge or select Tear off receipt to save a copy. |
| LRT | `/journey` moves through five career stops. |
| Lanyards | `/passes` opens an album of project builds and registrations. Stamps stay in the visitor’s browser. |
| Cat and fan | `/after-hours` lets visitors fill three supper orders. |
| Printer | `/contact` holds the contact slip, email address and downloadable vCard. |

Tap Merdeka 118 for rain and the moon to pause motion. Use Escape to return home from a section. The full reading view at `/classic` keeps earlier links to experience, skills and the contribution skyline working. `/space` redirects to the mamak.

The illustrated layers, typography and responsive layouts are in [src/mamak](src/mamak). The [design notes](docs/mamak/DESIGN.md) describe the artwork and type. Content lives in [src/data](src/data). Luma entries are public event links associated with registrations. They carry no attendance or award claims.

## Featured: Contribution Skyline

A year of activity as a GitHub-style heat map that folds up into an isometric 3D skyline. The [React canvas component](src/components/ui/contribution-skyline.tsx) draws it directly.

[![Timothy Lee’s GitHub contribution skyline](https://timothyleeyungyau.site/skyline.svg)](https://timothyleeyungyau.site/classic#flight-log)

The preview refreshes from my GitHub contribution calendar. Select it to explore the interactive skyline, inspect an individual day, or switch between the flat and 3D views.

## Running the portfolio site

```bash
npm install
cp .env.example .env.local   # optional settings for the live skyline and public domain
npm run dev
```

Production builds default to `https://timothyleeyungyau.site` for canonical links, the sitemap and the portfolio demo. Set `NEXT_PUBLIC_SITE_URL` to override this locally.

### Publishing the site

Push to GitHub `main` and follow the **Workers Builds: mission-timothy** check on that commit. Cloudflare handles the release. To redeploy, retry the latest main build in Cloudflare. Avoid starting a second manual deployment.

Wrangler checks the Workers Builds branch and commit against the packaged build ID and GitHub's current `main` before publishing. If GitHub is unreachable or the commit has changed, deployment stops. Verify the release by comparing [BUILD_ID](https://timothyleeyungyau.site/BUILD_ID) with the full commit SHA.

**Contribution data.** The server reads the public GitHub calendar for `timothylee58`. Setting an optional server-side `GITHUB_TOKEN` selects the GitHub GraphQL API. The interactive skyline labels sample data if the fetch fails. The README image returns an error on fetch failure so it never presents sample counts as real activity.

## About Me
I built full-stack, AI-powered applications — and I bring logistical operational context that most developers don't have.

My computer science background and working experience spans 3+ years in logistics operations and CRM workflows, 1 year each for restaurant merchant POS onboarding & support, and social media marketing. That experience sharpened my instinct for what makes software genuinely useful: reliability, speed, and smooth workflows that match how people actually work. I'm enthusiastic in building Agentic Workflows and Production-Grade RAG systems that solve real-world bottlenecks. My background isn't just in code—it's in the trenches of MNC startups.

Technically, I build with Next.js, FastAPI, PostgreSQL stack, with a focus on CI/CD and system reliability on top of modern stacks — Python, HTML5, CSS3, Tailwind, JavaScript, TypeScript, Pandas, NumPy, Scikit-Learn, Node.js, OpenCV, Webhooks, and RESTful APIs. On the infrastructure and cloud hosting side, I work with Supabase (Postgres), Redis, Render, Vercel, Github Actions, AWS, GCP, Azure and Cloudflare to ship and maintain production-grade applications. I also thrive in prompt engineering environments where rapid shipping meets rigorous engineering standards.

I'm deeply comfortable and familiar with AI-augmented development. Multiple LLM models are part of my workflow such as Claude Code, Codex, Cursor and etc — not shortcuts, but force multipliers on top of solid fundamentals.

Currently upskilling in machine learning & data science to deepen how I design systems and extract insight from data.

I'm actively seeking AI engineer or automation and software engineering roles — open to internships or permanent positions. I build with AI and build for AI. If you're building something meaningful and impactful - 

Let's connect.

- 📫 How to reach me ...

## Socials

- https://jomqr.my/yungyaulee
[Live portfolio](https://timothyleeyungyau.site/)

