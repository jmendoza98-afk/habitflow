# HabitFlow

A habit tracker I built to practice React. Add habits, pick which days of the week they repeat, and check them off. It tracks your streaks so you can see how consistent you've been.

Live site: https://habitflow-nine-phi.vercel.app

![Dashboard](Screenshots/Dashboard.png)

## What it does

- Add a habit with a name, emoji, color, and repeat days
- The main screen only shows habits scheduled for today
- Click the dots on a card to mark any of the last 7 days done (each dot is labeled with its weekday)
- Stats view with your streak, best streak, and a 90-day calendar
- Confetti when you finish everything for the day

![Stats](Screenshots/Stats.png)

## Built with

React, Vite, Recharts, canvas-confetti, CSS Modules, and localStorage. Hosted on Vercel.

## Run it locally

```bash
git clone https://github.com/jmendoza98-afk/habitflow.git
cd habitflow
npm install
npm run dev
```

## How it works

Each habit stores a list of dates marked done, and everything else is calculated from that:

- **Streak:** count back from today (or yesterday, if today isn't done yet) until a missed day
- **30-day rate:** days completed out of the last 30
- **Weekly chart:** only counts habits scheduled for each weekday

The logic is in `src/hooks/useHabits.js`.

## A bug I ran into

I first built dates with `toISOString()`, which uses UTC. In the evening, "today" became tomorrow, so streaks showed 0. Now every date is built from the local year, month, and day.

## Limitations

- No backend or database, so data stays in your browser
- The login is a demo: passwords aren't encrypted and all accounts share the same habits
- Streaks count every day, not just scheduled ones


