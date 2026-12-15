---
title: The fallback forgot the rule
slug: the-fallback-forgot-the-rule
one_liner: A fallback is older than the newest rule. When the main path fails, it quietly produces the output the rule was written to ban.
aka: degraded path bypasses policy; the safety net predates the invariant; policy on the happy path only
---
Every pipeline that matters has a fallback: when the best path cannot finish, a simpler path still delivers something. That is good design, and it is also a trap.

A fallback is usually written early, when the system had fewer rules. Later a rule arrives: this audience gets plain language, this field must never be empty, this number must be sourced. The rule is added where the work happens, on the main path, and its tests run on the main path. The fallback is not touched, because nothing about it changed.

Then something makes the main path fail more often. A stricter reviewer, a new model, a tighter quota. Now the fallback runs on most items, and it does exactly what it was written to do before the rule existed. Every check still passes: the step ran, returned, produced a valid file. The rule is in force in the code and absent from the output.

It differs from [fabrication under degradation](#fabrication-under-degradation), where the fallback invents facts. Here the fallback is truthful and still wrong, because it was never told what "right" now means. It is a cousin of a [silent failure](#silent-failure): nothing errors, and the summary line reads success.

Two habits prevent it. When a rule changes what the output must be, find every path that can produce that output, fallbacks first, and apply the rule there too, or make the fallback an output that already obeys it. And verify at the point of use: open the finished artifact where its reader will meet it, because a log line can only say that something was written, not what.
