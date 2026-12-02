[![make.fun · u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/hajilok/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/hajilok/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?ref=41fw6r6c)

# The Former Lover Who Now Runs Billing

The forecast is a single sentence: "A former lover returns this week: the feature flag you swore you'd delete in March now runs billing."
It borrows the calm certainty of a newspaper horoscope, the kind that never hedges and never explains itself.
That voice matters because the prediction is not mystical at all; it is a maintenance debt coming due.
Opening with a former lover sets up a romantic reunion, then the colon swaps the person for a piece of configuration.
The swerve is the joke's hinge, and it lands before the reader has time to brace for a work story.
Second person does the quiet damage, since "you swore" accuses the reader of making the promise personally.
Almost every programmer has named a date for deleting something temporary and then watched that date slide past.
March is specific enough to feel remembered rather than invented, which makes the broken vow sound documented.
"This week" gives the forecast its horoscope framing, a short window in which fate supposedly delivers the news.
But nothing here arrived by fate; the flag survived because cleanup had no owner and touching it felt riskier than leaving it.
That is how a temporary switch becomes load-bearing, first as a convenience, then as a dependency, then as infrastructure.
Billing is the cruelest possible destination for it, because money paths are the ones nobody dares to refactor casually.
A flag guarding a banner could be deleted on a quiet afternoon, but a flag inside billing demands meetings and rollback plans.
So the punchline is not merely that the old code returned; it is that it returned with leverage.
The former lover metaphor earns its keep there, since the relationship is unwanted, familiar, and suddenly impossible to leave.
Stock programmer jokes lean on coffee, semicolons, and code that worked yesterday, all of which the reader has seen a hundred times.
This line instead mines a fresher seam: feature-flag rot, the slow promotion of a shortcut into a system of record.
It also stays inside one breath, with no setup paragraph and no explanatory tail to soften the last two words.
Ending on "billing" leaves the reader holding the consequence, which is exactly where a horoscope would leave them too.

## Running it

Requires Node 22 or newer. Run `node main.ts` from the repository root.
The program writes the one-line forecast to `/output/entry.txt`.
It is fully deterministic: every run produces the same 100-character line, with no randomness and no input.
