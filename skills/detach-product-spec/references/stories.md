# User stories

> Read when you cut work into user stories, or when the user wants them as GitHub issues.

## Cut by value

A story leaves somebody able to do something they could not do before. "Create the table" and "build the screen" are tasks of the team: together they may make one story, alone they give nobody anything.

Begin with the thinnest path that reaches the result from end to end, even for one kind of user or one simple case. Then add stories, each for one reason: another group of people, another rule, a difficult case, more comfort.

Cut again when a story contains several results, or when its examples no longer share the same starting situation. Do not cut so far that a piece cannot be shown to anyone: the ways a request can end without success may share one story. Bill Wake's [INVEST](https://xp123.com/invest-in-good-stories-and-smart-tasks/) is a good last check: independent, negotiable, valuable, estimable, small, testable. If a story needs an answer from "Open questions", write which one.

A difficult case that protects people or data belongs to the first story it concerns. It is not an improvement for later. If that makes the first story large, take out comfort and variety, not the protection.

## Write one

```md
### S1. Return a tool after closing time

A member who finishes late wants to leave the tool in the locker, so that the loan stops the same evening.

- **Given** Amina has a drill on loan and locker 3 is empty, **when** she closes locker 3 on the drill and confirms, **then** the loan shows "returned at 21:40" and the reminder is cancelled.
- **Given** locker 3 is already closed, **when** she confirms it, **then** she reads that it is taken and sees the free ones. The loan stays open.

Rules: one tool per locker. After: nothing. Waits for: question 2.
```

- One sentence for the person, the need and the reason. The fixed form "As a…, I want…, so that…" is fine if the team uses it. The UK government's [guide](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories) says the goal matters most.
- At least one complete example, and one for what can go wrong where that matters. Given sets the situation, when is one action, then is what somebody can see. The [Gherkin reference](https://cucumber.io/docs/gherkin/reference/) recommends an outcome that can be observed from outside the system.
- Real values make an example testable: a time, a number, the message read. "Then it works" tests nothing.
- Keep headings in the form `### S1. Title`: the checker finds them this way.
- No size or priority unless the team gave it. The order of the list is your proposal, so say why the first comes first.

In French: « **Étant donné** …, **quand** …, **alors** … ». Write a normal sentence: « Un membre qui termine tard veut déposer l’outil dans le casier, pour que le prêt s’arrête le soir même. »

## Create the issues

Only if the user asks for it or accepts the offer. A yes to the document is not a yes to the issues.

1. Find the repository and its visibility: `gh repo view --json nameWithOwner,visibility`. If `gh` is absent or not connected, give the stories as text and stop there.
2. Look for the same titles among the open and closed issues: `gh issue list --state all --search "<title> in:title"`.
3. Show the exact list: repository, public or private, then the title and body of every issue. Point out confidential content, people's names, and any `@name`, which would notify somebody. In a public repository, take out figures and client names unless the user wants them there.
4. Wait for a clear yes to this list. If the list changes, show it again.
5. Create them one at a time, with the body in a temporary file: `gh issue create --repo <owner/name> --title "<title>" --body-file <file>`. Put titles in quotes that your shell does not interpret. Add no label, assignee or milestone that the user did not approve.
6. If one fails, stop. Say which exist and which do not. Before going on, look for the titles again, so that none is created twice.
7. Write each issue's number beside its story in the document, and give the links.
