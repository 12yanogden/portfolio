---
publishDate: 2026-12-31T00:00:00Z
author: Ryan Ogden
title: Bring Management Finished Work, Not Decisions
excerpt: Managers rarely say yes to a risk with their name on it. Hand them a finished improvement instead.
tags:
  - leadership
  - initiative
  - management
  - developer productivity
---

"That's important, but not urgent." If you've ever pitched an improvement to your team's workflow, you've probably heard some version of it. The idea is good. Everyone agrees it's good. And it will be done tomorrow, which is to say, never.

I pitched ideas that way for years. Then I stopped pitching and started building. I parallelized our database import process. I parallelized our testing pipeline. Nobody had to approve a plan, because there was no plan to approve. There was only something that worked.

It taught me how to get an improvement adopted: **don't bring management a decision to make; bring them finished work**.

---

## Why Good Ideas Stall

It's tempting to conclude that management doesn't care. I don't think that's true. Look at what a proposal asks of them.

It asks them to spend money. Management prefers the fix that costs less, and an improvement that doesn't exist yet is all cost and no benefit.

It asks them to take a risk. Approving your idea puts their name on it. If it fails, they're the one who said yes. Saying "not today" costs them nothing that anyone will notice.

And it asks them to do work. They have to understand the problem, weigh the options, and defend the choice.

Finished work asks for none of that. The cost is already known. The risk is much smaller, because they can see it run. The decisions are already made. It's one thing to approve an idea; it's another to accept a result.

## How to Do It

1. **Start Small**
   Pick an improvement you can finish without knocking your real work off schedule. A slow test pipeline is a good candidate. A rewrite is not.

2. **Pick Something the Whole Team Feels**
   Everyone waits on the tests. Everyone waits on the import. When you fix a shared pain, you don't have to explain why it mattered.

3. **Keep the Risk on Your Side**
   Make it easy to review and easy to undo. If it fails, own it. You're asking management to trust the result, so don't hand them the blame along with it.

4. **Know What Isn't Yours to Decide**
   This is not a license to go around security, the client, or production safeguards. Improve what you're already trusted to change.

5. **Hand Over Something Complete**
   Tested, documented, and ready to use. If your manager has to finish it, you've given them a proposal with extra steps.

6. **Let the Result Make the Argument**
   I once developed a feature myself while the rest of the team focused on the backlog and performance. Now it's how the team works: several features in parallel, one or two developers on each. A pattern that works is easier to adopt than a pattern that's described.

## If You're the Manager

Your developers have already noticed what's slow. If their ideas keep landing on "important, but not urgent", they will eventually stop bringing them to you. Give them room to fix small things without a meeting, and put your name next to theirs when they do.

If you're the developer, don't wait for that. Tomorrow never gets scheduled. Build it today.
