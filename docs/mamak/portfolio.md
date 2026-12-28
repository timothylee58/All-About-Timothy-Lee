# Inside the portfolio

[Back to Timothy’s introduction](../../README.md) · [Open the mamak](https://timothyleeyungyau.site/)

The illustration doubles as a menu. Each object has a matching text link.

| Pick | What you can do |
| --- | --- |
| [Laptop](https://timothyleeyungyau.site/projects) | Tear off a project receipt to save it. |
| [LRT](https://timothyleeyungyau.site/journey) | Follow the stops on my career journey. |
| [Lanyards](https://timothyleeyungyau.site/passes) | Browse hackathon projects, certificates and event registrations. Stamps stay in your browser. |
| [Cat and fan](https://timothyleeyungyau.site/after-hours) | Fill three supper orders. |
| [Printer](https://timothyleeyungyau.site/contact) | Get my email address or save my contact card. |

Tap the Petronas Twin Towers for rain or the moon to pause motion. Press Escape to return to the table. The [reading view](https://timothyleeyungyau.site/classic) includes my experience, skills and contribution skyline. Older links to `/space` redirect home.

See [the design notes](DESIGN.md), [illustration and layout](../../src/mamak), and [portfolio content](../../src/data). Event registrations link to public Luma listings and don’t imply attendance or an award.

## Running the portfolio site

```bash
npm install
cp .env.example .env.local   # optional local settings
npm run dev
```

Production builds default to `https://timothyleeyungyau.site` for canonical links, the sitemap and the portfolio demo. Set `NEXT_PUBLIC_SITE_URL` to override this locally.

### Publishing the site

Push to GitHub `main` and follow the **Workers Builds: mission-timothy** check on that commit. Cloudflare handles the release. To redeploy, retry the latest main build in Cloudflare. Avoid starting a second manual deployment.

Wrangler checks the Workers Builds branch and commit against the packaged build ID and GitHub's current `main` before publishing. If GitHub is unreachable or the commit has changed, deployment stops. Verify the release by comparing [BUILD_ID](https://timothyleeyungyau.site/BUILD_ID) with the full commit SHA.

**Contribution data.** The server reads the public GitHub calendar for `timothylee58`. Setting an optional server-side `GITHUB_TOKEN` selects the GitHub GraphQL API. The interactive skyline labels sample data if the fetch fails. The README image returns an error on fetch failure so it never presents sample counts as real activity.
