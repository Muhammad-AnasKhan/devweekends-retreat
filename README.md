# Dev Weekends retreat

Public teams and leaderboard for the Dev Weekends Core Team Retreat 2027, with an admin panel to run them.

| Page | Who sees it | What it does |
| --- | --- | --- |
| `/` | Everyone | Home page in the banner look. Each cursor is a team. |
| `/leaderboard` | Everyone | The leader on a big card, then the other teams. Refreshes on its own every 20 seconds. |
| `/teams` | Everyone | Who is in which team. |
| `/activities/vision-2126` | Everyone | The first activity, with a countdown that runs on the device it was started on. |
| `/admin` | Admins | Three tabs: points, the list of people, and the list of teams. Add, edit or delete any name. |

## Run it locally

```bash
npm install
```

Create `.env.local` with the admin password you want to use:

```bash
echo "ADMIN_PASSWORD=choose-something-long" > .env.local
```

```bash
npm run dev
```

Local changes are saved in `.data/state.json`. They never touch the live site.

## How it works

- **Starting data** is in `lib/seed.ts`. It is only used until an admin saves the first change. Keep emails and phone numbers out of it.
- **Saved data** on Vercel is one JSON file in a private Vercel Blob store connected to the project.
- **Public pages are cached** and rebuilt when an admin saves, so a crowd watching the leaderboard does not use up storage reads.
- **Colours** are in `lib/retreat.ts`. No two teams share one, so picking a colour that is taken swaps the two teams.
- **Activities** are in `lib/activities.ts`. One with `open: false` has no page. Set it to `true` and push to put it on the site. The header always leads to the newest open one.
- **Deleting a team** shares its people between the other teams, so nobody drops off the list.
- `TOTAL_POINTS` in `lib/retreat.ts` is the length of a full bar on the leaderboard.

## Change the admin password

Edit `ADMIN_PASSWORD` in the Vercel project under Settings, Environment Variables, then redeploy. Everyone who is signed in gets signed out.
