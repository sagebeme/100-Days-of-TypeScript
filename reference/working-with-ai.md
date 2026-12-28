# Learning with AI tools

AI chat apps and coding tools can write most days of this course in seconds. That makes them useful tutors and bad substitutes: in an interview, or when something breaks at work, the knowledge has to be in your own head. You can finish this course without any AI tool, and you never need to pay for one.

**The short version:** try first, ask for hints rather than answers, never paste secrets, and never keep code you can't explain.

This page is about using AI *while you code*. Building apps that call an AI model is [Phase 7](../phase-7-ai/day-075-call-an-llm/README.md).

## Why try by yourself first

Anthropic, the company that makes Claude, [ran a study](https://www.anthropic.com/research/AI-assistance-coding-skills), published in January 2026. It gave 52 mostly junior developers a small job using a Python library they didn't know. One group could use an AI assistant and the other couldn't. In a quiz straight afterwards, the AI group averaged about 50% and the group that coded by hand about 67%.

How people used the AI seemed to matter. The ones who handed the work over averaged under 40%. The ones who asked for explanations, or asked about the ideas behind the code, averaged 65% or more.

Don't read too much into it. The study was small, covered one library, and tested people on the same day, not months later. It also can't prove that asking for explanations *causes* better scores: maybe people who like to understand things ask more questions.

It does fit how this course works: write it, run it, get it wrong, fix it. So give each step a real try, say 15 minutes. Read the error, and the day's README again. Then ask.

## Good questions, and ones that cheat you

| Ask this | Because |
|---|---|
| "Explain this type error in plain words, but don't fix my code: `Argument of type '"stundet"' is not assignable to parameter of type 'TicketType'`." | You learn to read the error (Day 3). |
| "Here's my function and the failing test. Give me one hint, not the answer." | The last step stays yours. |
| "My tests pass. What did I miss? Ask me about inputs I haven't tried." | You practise finding the gaps yourself. |
| "What's the difference between `unknown` and `any`? Use an example that isn't my exercise." | You get the idea, not the solution. |
| "Quiz me on discriminated unions, one question at a time. Wait for my answer." | You find out what you can remember without looking (Day 20). |

These feel quick and teach you little:

- "Write today's function", before you've tried.
- Pasting in every error and copying out every fix until the tests go green.
- "Is this right?" Run the tests. They check your code; a chat app gives you an opinion about it.

If you do take an answer from an AI, treat it like the `solution/` folder: read it, close it, write your own from memory.

## The tools

Plans change often, so there are no prices or limits here: follow the links. Checked on 29 December 2026.

| Tool | What it is | Free or paid |
|---|---|---|
| A chat app, such as [Claude](https://claude.com/pricing) or [ChatGPT](https://learn.chatgpt.com/docs/pricing) | You type questions and paste code. | Both have a free version. That's enough for this course. |
| [Claude Code](https://code.claude.com/docs/en/setup) | A coding tool: it reads and edits the files in your folder and runs commands. | Paid. It needs a paid Claude plan or a Console account; the free Claude plan doesn't include it. |
| [Codex](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) | OpenAI's coding tool. | Included with free ChatGPT, says that page. The [pricing page](https://learn.chatgpt.com/docs/pricing) lists only the desktop app under Free, so we can't say whether the terminal version is included. |
| [GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans) | GitHub's assistant, in your editor and in the terminal. | A limited free version, and a free plan for verified students. |
| [OpenCode](https://opencode.ai/docs/) | An open source coding tool. You connect it to an AI model you choose. | The tool is free. The model may not be. |

**Using Claude Code?** Its [Learning style](https://code.claude.com/docs/en/output-styles) leaves a few lines for you to write, marked `TODO(human)`. Turn it on with `/output-style learning`. It still writes the rest, so do the day's exercise yourself first.

**The instruction file.** Coding tools look for a file of instructions in the project. Ours is [AGENTS.md](../AGENTS.md), and `CLAUDE.md` points Claude Code to it. It asks the tool to be your tutor: hints first, and no looking in `solution/`. It's a request, not a lock, and the tool may not always follow it. If it starts writing your answer, stop it and say "hint only". A chat app doesn't see the file, so tell it yourself: "Be my tutor. Give me one hint at a time and don't write the answer."

## What never to paste

- **Passwords, API keys and `.env` files** (you'll have some from Day 45). What you paste goes to another company's computers. If it happens, replace the key straight away.
- **Other people's data**: names, phone numbers, ID numbers, M-Pesa messages. It isn't yours to share.

The AI doesn't need them. Make up a name and a number, and write `API_KEY=xxx`. A coding tool can open files without you pasting anything, so don't start one in a folder that holds real secrets.

## Checking what it gives you

An AI's answer can look tidy, sound sure of itself, and be wrong. Before you keep any of it:

1. **Read every line** and say what it does. Look up any function you don't know in the official docs, such as [MDN](https://developer.mozilla.org) or [Node's](https://nodejs.org/api/). If it isn't there, the AI may have made it up.
2. **Run the day's tests and the type checker**: `npm test -- day-024`, then `npm run typecheck`. If it changed a test to make it pass, undo that.
3. **Look up every npm package before you install it.** AI tools sometimes name packages that don't exist: [one study](https://arxiv.org/abs/2406.10279) of 16 older models found made-up names from commercial and open source models alike. Someone can publish a harmful package under such a name, so "it installed" proves nothing. Open its page on [npmjs.com](https://www.npmjs.com): is the spelling right, do lots of people download it, does it link to real source code? The days here tell you when you need a package.
4. **Don't trust `any` or `as` used to silence an error.** They stop the type checker from looking; they don't change the value. This passes the type checker and prints `500100`:

   ```ts
   const amount = JSON.parse('{"amount":"500"}').amount as number;
   console.log(amount + 100);
   ```

   Check the value instead (Days 24 and 44).
5. **Keep changes small.** Ask for one function, not a whole file, and look at `git diff` before you commit. Did it change only what you asked for?
6. **Can't explain it? Don't keep it.** Ask about the part you don't follow, or write it a simpler way.

[Day 98](../phase-8-portfolio/day-098-fix-an-open-source-issue/README.md#check-an-ais-sorting) has an exercise in exactly this.

## Sources

Opened on 29 December 2026. We read what these pages say; we haven't tested how each tool behaves with this course.

- Anthropic: [How AI assistance impacts the formation of coding skills](https://www.anthropic.com/research/AI-assistance-coding-skills), [Claude plans](https://claude.com/pricing)
- Claude Code: [setup](https://code.claude.com/docs/en/setup), [instruction files](https://code.claude.com/docs/en/memory), [output styles](https://code.claude.com/docs/en/output-styles)
- OpenAI: [Codex with your ChatGPT plan](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), [pricing](https://learn.chatgpt.com/docs/pricing), [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- GitHub: [Copilot plans](https://docs.github.com/en/copilot/get-started/plans), [custom instructions](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions)
- OpenCode: [introduction](https://opencode.ai/docs/), [instructions](https://opencode.ai/docs/instructions/)
- Spracklen and others: [We Have a Package for You!](https://arxiv.org/abs/2406.10279), on made-up package names (2024, revised 2025)
