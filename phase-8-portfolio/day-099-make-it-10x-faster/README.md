# Day 99: Make It 10x Faster

*A brief and a test suite. No walkthrough.*

## The brief

Tikiti's end-of-season report works. Every number is right, and the code reads nicely. On a real season it takes over a second and a half, and more as the platform grows, so the organisers' dashboard times out. Make `report.ts` at least **10x faster** without changing a single number, name or ordering it produces.

`original-report.ts` is a frozen copy of the report as it is now. The tests compare yours with it on several made-up seasons, including the awkward ones: ties, an empty season, an event nobody bought, orders just after midnight in Nairobi. Then they time both.

## The method

Performance work without measuring is guessing, and the guess is usually wrong.

1. **Measure.** `node phase-8-portfolio/day-099-make-it-10x-faster/starter/bench.ts` times both versions at four sizes. Watch what happens to the time when the orders double. Twice the time is fine. Four times the time means something is n².
2. **Profile.** Run with `--cpu-prof` (the command is at the top of `bench.ts`), then open the `.cpuprofile` in Chrome DevTools (**Performance → Load profile**) or VS Code. Look at the **bottom-up** view: which functions have the most *self* time? The answer may surprise you.
3. **Fix the biggest thing, then measure again.** One change at a time, running the tests after each. Stop when you're comfortably past 10x. The code should still read well: fast code nobody can change isn't a win.

## What to look for

Real slow code is rarely one bad algorithm. It's reasonable-looking lines doing more work than they seem to:

- `list.find(...)` or `list.filter(...)` **inside a loop over another list**: that's n × m. Build a `Map` once.
- Objects that are **expensive to create** but cheap to use, created again on every iteration.
- **Sorting inside a loop**, when once at the end would do.
- `array.includes` on a growing array, where a `Set` would do.

## Then ask: is each trick still worth it?

A speed-up is usually a trade: a cache spends memory, a clever loop is harder to read. It was a good trade on the day somebody measured it. Did anybody look again?

In 2025 the game Helldivers 2 took up about 154 GB on a PC. Its makers [stored many files several times](https://steamcommunity.com/games/553850/announcements/detail/543369627969783287) to help old hard disks, because loading might be up to 10 times slower without the copies. That number came from the industry, doubled to be safe. Then they [measured their own game](https://steamcommunity.com/games/553850/announcements/detail/491583942944621372): a few seconds, at worst. The game is now about 23 GB.

When you're past 10x, take your changes out again one at a time, and run `bench.ts` for each. Keep the ones that earn their place. For each one you keep, write a comment: what it costs, what you measured, and when it would stop being true.

**Try it on ours.** Once you've finished, open `solution/report.ts` and find `partsCache`, which remembers the month and hour for each hour of the season. Is it worth its lines? Guess, then take it out and measure.

<details>
<summary>What we measured</summary>

It stays. With 8,000 orders the report took 20 to 30 ms with the cache, and 88 to 122 ms without. But look at the comment above it: it's only right because Nairobi is a whole number of hours from UTC. If Tikiti starts selling in India (+05:30), it gives wrong hours, and no speed makes up for that. That's why the reason has to stand next to the trick.

</details>

## Done when

```bash
npm test -- day-099
```

The speed test prints both times. The ratio is measured in the same process, the best of several runs, so a busy laptop slows both versions alike.

## Stretch

- Write down, for each change, how much faster it made things. Which one mattered most? Were you right before you profiled?
- The report is now linear. Make it *incremental*: keep running totals as orders come in, so the dashboard never recomputes the season.
- Try it with a million orders. What's the slow part now? (Hint: memory.)
