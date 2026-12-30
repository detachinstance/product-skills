# Compare

> Read when you put candidates in order, or when the user asks what an existing score is worth.

## State the gain in the unit of the goal

"Impact: 8 out of 10" cannot be discussed. "Between 5 and 20 fewer late returns a month" can: somebody may know better.

- Start from the most it could change. If 30 of 90 late returns happen on a Sunday, an item about Sundays gains 30 at the very most, and only if it works every time.
- Then the least. It is often 0, and writing 0 is honest when nothing shows that the item will work.
- The ends are your proposal, so mark them as assumed, with the test that would narrow them. The ceiling may be known.
- Being mentioned is not being the cause. Votes, requests and complaints show that a subject exists, not how much it moves the goal. An item can have many votes and a gain of 0 on this goal.
- If the goal gives no unit, use small whole numbers from 0 to 3, still as ranges, and write what 0 and 3 mean.
- An item that serves another goal, such as a debt or a sale, is not turned into the same unit by force. Give its own effect and what waiting costs, and let the text decide.

The effort is the team's, in the unit they use, kept as the range they gave. "At least 20" stays "at least 20".

## The table

It lives in the team's document, so that anyone can correct a value and run the trial again:

```md
| Item | Gain (late returns avoided a month, of 90) | Effort (weeks) | Needs | Ends in |
| --- | --- | --- | --- | --- |
| C1. Return locker | 5 to 30 [assumed: count Sunday returns in May] | 3 to 5 [known: team, 2 May] | | Next |
| C2. Reminder the day before (with C5) | 5 to 20 [assumed: try with one branch] | 1 to 2 [known: team, 2 May] | C3 | Now |
| C3. Phone numbers kept up to date | must | 1 [known: team, 2 May] | | Now |
| C4. Statistics page | 0 | [missing: ask the team] | | Not done |
```

- French headings: Sujet, Gain, Charge, Dépend de, Décision. An obligation carries `must` or `obligation` in the Gain column.
- A row begins with its code. One number or one range in each cell, and no other figure outside the mark, except "of 90".
- A merged item is named in the row that keeps it. If an item is cut in two, the second part takes a new code.
- An obligation nobody has confirmed carries `0` with its mark, `[missing: ask the accountant]`: it is neither compared nor taken off the capacity.
- Two items that aim at the same people share a ceiling. Write under the table that their gains cannot be added.
- An item that is only useful because it opens the way to another shares its row.

## Read the trial

```text
Middle values, capacity 5, obligations first: C3
  in   C2. Reminder the day before (with C5)  (gain per effort 8.33, rank 1 to 2 of 2)
  out  C1. Return locker  (gain per effort 4.38, rank 1 to 2 of 2)
  Left over: 2.5
  not compared: C4. Statistics page (effort missing or unreadable)

The choice changes in 1 of 9 trials:
  C2 gain 5: C2 out; C1 in
```

- **Rank 1 to 2**: inside your ranges, either can come first. Do not present their order as a result. When every range begins at 0, all the ranks are open: rely on the list of changes, on the efforts, and on the cheapest check that would raise one of those zeros.
- **A value that changes the choice** is worth checking before the work begins, if the check costs less than a mistake. Put it in "What would change this choice".
- **The choice holds in every trial**: say so, and stop comparing. It holds inside the ranges you wrote. If the ranges are wrong, so is the answer.
- **Left over** is not to be filled at any price. It absorbs what the estimates did not foresee.
- The trial moves one value at a time, then all the efforts together. It knows nothing of the period in which a gain can be seen, of the order inside the period, or of the cost of waiting. Those are yours to weigh.
- It adds gains that overlap. Of two items with a shared ceiling, the second is worth less than its row says.
- It counts one total. If the work rests on one person, give that person's capacity instead: with 8 weeks for Ana and 3 for Leo, who leaves, an item of 9 weeks that only Ana can do does not fit in 11.

Without Node.js, do the same by hand for the three items nearest the limit: what if this one takes its longest effort, or brings its smallest gain?

If the efforts are nearly all missing, do not run it. Order by obligation, evidence and cost of waiting, and say that you do not know how much fits.

## An existing score

Teams often multiply or divide a few marks, such as reach, impact, confidence and effort. The result has decimals that the marks do not have.

1. Ask where each mark comes from: counted, or guessed? By whom, and when?
2. Give the guessed marks the range their author would accept, and run the trial, or recalculate the top items by hand.
3. Say which places are solid and which are not: "The first two could swap if reach is 20 % lower. The last one is last in every case."
4. Check what the score cannot see: an obligation, a dependency, two rows for one problem, work already begun.

Without the marks behind it, 42 against 40.5 is a tie. You do not need the marks to say so, but you cannot recalculate either. Do not replace a score with another one. The team needs to know which question to answer, not a better decimal.
