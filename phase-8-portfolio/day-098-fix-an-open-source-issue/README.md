# Day 98: Fix an Open-Source Issue

*A brief and a test suite. No walkthrough.*

## The brief

You'll use open-source code every day of your career. Today you give some back. The practice is on `slugo`, a small slug library that Tikiti's event URLs depend on. It has its own README, CONTRIBUTING guide, changelog, tests, and seven open issues in `ISSUES.md`. Then you do it for real.

Most first contributions fail for reasons that have nothing to do with code: the fix changes what already worked, it patches the one example instead of the cause, it has no test, or nobody can tell what it closes. The tests today check for all of those.

## The job

1. **Read before you touch anything**: `slugo/README.md` (what slugo promises), `CONTRIBUTING.md` (how they want changes), then `ISSUES.md`.
2. **Triage.** Which issues are real bugs? Which report is a duplicate? Which isn't a bug at all? Several share one cause. Find it in `src/slugify.ts` before fixing anything. Then do *Check an AI's sorting*, below, while the bugs are still there.
3. **Reproduce** each bug as a failing test in `slugo/test/slugify.test.ts`, mentioning its issue number. Watch each one fail.
4. **Fix the cause.** One change to how `slugify` works fixes four reports. The fifth needs a few new letters in `transliterate.ts`, and the sixth a clear error.
5. **Don't change what works.** The library's existing tests must pass unchanged, and so must a list of real slugs made by 2.3.1: those are people's URLs.
6. **Changelog**: one line per fix under `## Unreleased`, ending with the issue number.
7. **`PULL_REQUEST.md`**: what was wrong, why, how you fixed it, anything that changed on purpose, and a `Fixes #N` line for each issue it closes. GitHub closes those issues when the PR is merged.
8. **`REPLIES.md`**: a kind reply to each issue that needs no code, under `## #N`. Point the duplicate at the original.

## Check an AI's sorting

Do this after step 2, before you change any code: your fix changes what `slugo` prints. A free chat app is enough, and with no AI at all you can use the example below.

1. **Write your own sorting down first**: for each issue, real bug, duplicate or not a bug, and which ones share a cause.
2. **Ask the chat app.** Paste in `ISSUES.md`, `slugo/README.md` and `slugo/CONTRIBUTING.md`, then: "Sort these issues. For each one, say whether it's a real bug, a duplicate or not a bug, and which ones share a cause. Give your reason." You haven't shown it the code, so anything it says about the cause is a guess.
3. **Check every claim by running it**, the ones you agree with too. In this day's folder, make a file called `starter/try.ts`, change the last line for each claim, and run it with `node starter/try.ts`. Delete the file when you're done.

   ```ts
   import { slugify, transliterate } from "./slugo/src/index.ts";

   console.log(slugify("Jazz 🎷 Night"));
   ```

   Test the reason as well as the label: try titles of your own, not only the one in the issue.
4. **Write down what you found**, one line per issue: the claim, what you ran, what it printed, and what the AI got wrong or why it was right.

<details><summary>No AI? Sort out this one (open it after you've done your own)</summary>

We made this up for the exercise. It isn't a real AI's answer, but it sounds as sure as one can. **Three of the entries have a mistake in them**, in the label or in the reason. Find them by running `slugo`.

> - **#12: real bug.** A symbol with a space on each side leaves two dashes, and `— Jazz —` keeps one on each end.
> - **#15: real bug.** `transliterate` already turns these letters into Latin ones, but `slugify` throws the result away afterwards. The fix belongs in `slugify`.
> - **#19: real bug, with a cause of its own.** The `maxLength` code is off by one: cut any title just after a space, even a plain one like "Jioni Jazz Night", and the dash stays on the end.
> - **#21: not a bug.** `lowercase: false` is documented as keeping the capitals. Leave the option out and the slug is lower case.
> - **#23: real bug, but a small one.** It already throws a `TypeError`, as the README promises. Only the message needs to be clearer.
> - **#24: real bug, not a duplicate of #12.** That title has two emoji in a row, and each one adds a dash. #12 has only one emoji, so fixing it won't fix this.
> - **#26: real bug.** The README allows any string as a separator, but the dots are missing from the result.

</details>

**Before you send anything to a real project**, check it the same way. Somebody, often a volunteer, has to read every report and fix you send. The maintainer of curl, a tool used all over the world, [stopped paying for security reports](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/) in January 2026. A flood of poor AI-written reports was one of his reasons: in 2025, fewer than one report in twenty turned out to be a real security problem. So never send an AI's report or fix that you haven't run and can't explain, and read the project's rules on AI first. [curl's](https://curl.se/dev/contribute.html) say you must tell them if an AI found a security problem, and double-check it before you report it.

## Done when

```bash
npm test -- day-098
```

## Then do it for real

1. Find a project you actually use: a library from this course (Zod, Hono, Vitest, Drizzle, TanStack Query), or something smaller.
2. Look for issues labelled **good first issue** or **help wanted**. Pick a small one that has a way to reproduce it, and that nobody has claimed. Before you start, comment: "I'd like to work on this. Here's my plan: …".
3. Fork, clone, and get *their* tests passing before you change anything. Read their CONTRIBUTING file; it's different everywhere.
4. Then everything above: a failing test, the smallest fix for the cause, a changelog line if they keep one, and a clear PR.
5. Expect review comments. They're the point: answer each one, push fixes, and don't take it personally.

Documentation fixes count too. A confusing sentence in a README that you understood the hard way is a perfect first PR.

## Stretch

- `slugo` has no benchmark. Tomorrow is Day 99: would your fix make it slower? Measure it.
- Add a `locale` option: German `ä` → `ae`, Swedish `ä` → `a`. Write the proposal as an issue first. A new option is a design discussion, not just a PR.
