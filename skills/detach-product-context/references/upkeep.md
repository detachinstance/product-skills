# Keep it true

> Read to review an existing `product.md`, or to record a decision.

## The review

Suggest one after a launch, a change of price or of strategy, or when the checker finds dates that are too old. Every three months is enough for a product that moves little.

1. **Run the checker**, then read the whole page. By default it reports a source older than twelve months and an `Updated` date older than six. Change this with `--months` and `--review` if the product moves faster.
2. **Go back to the sources.** Open the documents each fact quotes, and those written since `Updated`. Read the website and the labels of the interface again. Open the web links: the checker does not.
3. **Give each doubtful line one outcome:**

| What you find | Propose |
| --- | --- |
| A newer source says something else | The new line, with the new source and its date |
| The source is old, nothing contradicts it | Keep it, and name who can confirm it. Once confirmed, the mark takes their role and the day |
| The source exists, but you cannot open it | Keep the line, and tell the user you did not check it |
| The source no longer exists | Assumed, with a way to test it, until somebody finds a proof |
| The date of a goal has passed | Ask: reached, moved or dropped? Never renew a goal yourself |
| Two lines, or a line and a document, disagree | Both sentences, and a question |
| A link is broken | The new path if you found the file, otherwise remove the line |
| It only concerns one feature, or changes nobody's work | Remove it |

4. **Show the exact lines**, then wait:

```diff
-| Plots empty for over a month | 11 of 160 | Plot register, May 2027 |
+| Plots empty for over a month | 7 of 160 | Plot register, November 2027 |
```

Under each change, one sentence: why, and from which source. Number the changes so that the user can accept some and refuse others. Separate what you can prove from what needs their answer.

5. **Write only what was accepted**, then change `Updated`. If nothing had to change, propose the new date alone: it tells the next reader that somebody looked. If nothing changed and part of the page could not be reviewed, leave the date. In both cases, say what you could not check.

Do not refresh a date in a mark without a new proof. A recent date on an old fact is worse than an old date.

## Record a decision

A decision that lasts changes a line of the page. Find that line and write the new state, in the present, with the reason in a few words and the date in the mark:

```diff
-- Rent reminders are sent by post. [known: council of 14 January 2027]
+- No rent reminders by post: most came back unopened. [known: council of 8 July 2027]
```

- The old line goes away. Do not write "previously", cross it out or add a "Decisions" section: Git keeps the past, and a page that tells its own story soon fills two.
- If the reason was not given, ask for it. Without an answer, write the decision without a reason. Do not guess one.
- Look for the other lines the decision affects: a measure that no longer makes sense, a user, a word, a linked document.
- A decision about one feature goes in its specification. A wish, or an idea still under discussion, does not go in the page.
- "We decided", from the user, is known. "I think we'll drop it" is not yet a decision: ask.
- Show the lines and wait for a yes, as for any change. If the user dictated the exact line and said to write it, write it.

## If the team wants to keep the history

Look for a place that exists already: a folder of decisions, a page in their tool, the minutes. Otherwise suggest one file, `docs/decisions.md`, linked from "Documents". Create it only if they want it. Newest first:

```md
## 8 July 2027: no more rent reminders by post
**Why**: most came back unopened.
**Decided by**: the council
**Replaces**: the decision of 14 January 2027
```

The log says how the team got there. `product.md` says where it is. Check the readers of the log as you do for the page: reasons are often more confidential than decisions.
