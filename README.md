# HabitFlow

HabitFlow is a habit tracker I built with React. You make a list of habits, pick which days of the week each one should happen, and check them off as you go. The app keeps track of your streaks and shows how consistent you've been.

**Try it here:** https://habitflow-repbnbgwy-jonathans-projects-ecc9a6df.vercel.app/

![Dashboard](Screenshots/Dashboard.png)
![Stats](Screenshots/Stats.png)

## What you can do

- Add a habit with a name, emoji, color, and the days it should repeat
- See only the habits that are scheduled for today
- Check off today's habits and watch the progress ring fill up
- Click the little dots on a card to mark a past day done (or undo it) if you forgot
- Open a habit's stats to see your streak, your best streak, and a 90-day calendar
- Get a confetti burst when you finish everything for the day


## Built with

- **React**: the UI, using hooks like `useState` and custom hooks
- **Vite**: runs the dev server and builds the app
- **Recharts**: the weekly bar chart
- **canvas-confetti**: the celebration animation
- **CSS Modules**: styles that stay scoped to each component
- **localStorage**: saves your data in your browser
- **Vercel**: hosts the site, and it redeploys when I push to GitHub

## Running it on your computer

You'll need [Node.js](https://nodejs.org) installed. Then:

```bash
git clone https://github.com/jmendoza98-afk/habitflow.git
cd habitflow
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## How it works

Each habit is saved as an object that looks like this:

```js
{
  name: 'Read',
  scheduledDays: ['Mon', 'Wed', 'Fri'],
  completions: { '2026-12-02': true }
}
```

The `completions` part is just a list of dates with true or false. Everything else is calculated from it:

- **Streak:** starting at today, count backwards until you hit a day that wasn't completed.
- **30-day rate:** how many of the last 30 days you completed, as a percentage.
- **Weekly chart:** each day only counts the habits scheduled for that weekday. A Monday/Wednesday/Friday habit doesn't count as "missed" on Tuesday.

All the logic lives in `src/hooks/useHabits.js`.

### A bug I ran into

My first version put completed habits on the wrong day in the chart. The cause was `toISOString()`, which gives the date in UTC, not your local time. Depending on the time of day, "today" could land on tomorrow's date. I fixed it by building the date string from the local year, month, and day instead.

## Limitations

I want to be upfront about what this app doesn't do yet:

- **No backend or database.** Your data lives in your browser, so it won't show up on another device or browser.
- **The login is just for show.** It's a front-end demo. Passwords aren't encrypted and all accounts see the same habits, so please don't use a real password.
- **Streaks count every day,** not only scheduled days. A Mon/Wed/Fri habit will reset its streak on Tuesday.

## What I'd like to add

- A Node.js backend with a real database
- Proper login with hashed passwords, and separate habits for each user
- Streaks that only count scheduled days
- Tests for the streak and completion-rate math

