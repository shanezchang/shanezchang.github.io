---
title: "Why We Stopped Using Holistic LLM-as-Judge: Inside PeopleSearchBench"
slug: "why-we-stopped-holistic-llm-judge"
lang: "en"
date: "2026-12-19"
summary: "Asking an LLM to score AI people-search results on a 1–10 scale failed on stale knowledge, score drift, and circularity. Here is how Criteria-Grounded Verification reached 86.5% agreement with human annotators (κ = 0.84) against a double-blind human ceiling of κ = 0.87."
teaser: "Letting an AI grade another AI on a 1–10 scale is like letting restaurants write their own Yelp reviews. How we redesigned people-search evaluation from the ground up — and got it published at EMNLP 2026."
tags:
  - Eval
  - Agent
  - PeopleSearchBench
readingMinutes: 7
evidence: "L1 · PUBLIC"
pair: "why-we-stopped-holistic-llm-judge"
---

*An adapted version of the engineering write-up I originally drafted in April 2026 for [PeopleSearchBench](https://github.com/LessieAI/people-search-bench) ([ACL Anthology](https://aclanthology.org/2026.emnlp-industry.66/) · [arXiv:2603.27476](https://arxiv.org/abs/2603.27476), EMNLP 2026 Industry Track, MIT-licensed). Full disclosure up front: this was a 13-author team effort, I am fourth author and corresponding author, and I work on the core agent system behind Lessie AI at Superlinear.*

Earlier this year, our team ran into a problem that should have been straightforward: comparing AI people-search tools.

We tested a handful. One returned 15 neatly formatted LinkedIn-style profiles, except half those people had changed jobs six months earlier. Another nailed a niche query, then came back empty on the next three. A third produced names we could not verify even existed.

The frustrating part was that several tools were genuinely impressive. We just had no honest way to compare them. Every vendor publishes its own metrics, benchmarked against its own queries, measured by its own definition of "good." It's like comparing restaurants where each one writes its own Yelp review.

So we built [PeopleSearchBench](https://github.com/LessieAI/people-search-bench): 119 multilingual real-world queries, four platforms, three scoring dimensions, all open source. The leaderboard gets the clicks, yet the harder engineering problem came first: **how do you get an AI to evaluate an AI without the whole loop turning circular?**

## People search isn't document search

Standard retrieval benchmarks like TREC and BEIR work well for document relevance. They break down on people.

When you search for "senior ML engineers at Google in the Bay Area," every returned record is a real person. Their title, employer, and city are checkable facts, not matters of taste. Asking "is this document about machine learning?" is a different problem from asking "does this person still work at Google today?"

Three forces also pull against each other at once: **precision** (right people?), **volume** (enough of them?), and **usefulness** (actionable now, or 30 minutes of extra research each?). Returning three dead-on profiles and fifteen solid ones serve different needs. Collapsing them into one grade throws away the exact tradeoff a buyer cares about.

## We tried the obvious thing first. It failed.

Our first prototype handed each result to an LLM and asked for a 1–10 relevance score—the standard [LLM-as-Judge](https://arxiv.org/abs/2306.05685) recipe. Three flaws broke it almost immediately.

**Stale knowledge.** We asked GPT-4 whether someone currently worked at Google. It said yes, pulling from a LinkedIn snapshot frozen in its training data. That person had left eight months earlier. People switch jobs constantly; in people search, six months ago might as well be wrong.

**Score drift and style bias.** Running the exact same evaluation twice with minor prompt edits shifted scores by 1–2 points—often equal to the entire gap between competing platforms. We also hit [self-preference bias](https://arxiv.org/abs/2410.21819): the judge subtly rewarded verbose, nicely written prose over terse structured records.

**The circular trap.** Using an LLM to grade another AI's output measures closeness to the judge's preferences rather than ground truth. As Ian Soboroff [put it](https://pmc.ncbi.nlm.nih.gov/articles/PMC11984504/): "You are declaring the model to represent ideal performance, and so you can't measure anything that might perform better than that model."

We needed evaluation anchored in checkable facts, not vibes.

## Stop asking "how good?" — start asking "true or false?"

The fix is simple: replace one subjective question ("rate this result") with a checklist of objective, falsifiable ones.

Take the query: `"Find senior ML engineers at Google in the Bay Area."`

**Step 1 — extract criteria.** We narrow the LLM's role to parsing the query into atomic requirements:

- `c1`: Senior-level ML engineering role
- `c2`: Currently at Google
- `c3`: Bay Area location

**Step 2 — verify each criterion against live web evidence.** No relying on training memory. We run fresh web searches through the [Tavily](https://tavily.com) API and judge each item strictly against retrieved pages:

```text
Person: Jane Doe
  c1: met       (LinkedIn: "Staff ML Engineer at Google")
  c2: met       (Confirmed on Google Research page)
  c3: not_met   (Location: New York, NY)
  -> relevance = 2/3 = 0.67
```

Met, partially met, or not met. No 1–10 scales, no style bonus, no "seems close enough."

That change shrinks the LLM from "source of truth" down to two jobs it handles reliably: structured extraction and reading comprehension against supplied text. Prior work on the DeCE framework observed the same split: decomposed fact-checking correlated at **0.78** with expert human judgment, compared to **0.35** for standard LLM-as-Judge.

We call our pipeline **Criteria-Grounded Verification** (full specification in the [paper](https://arxiv.org/abs/2603.27476)).

## Does the judge actually agree with humans?

Calling a pipeline "grounded" means little without testing it against human annotators. In the paper's validation (Tables 11 and 12), we checked **200 person-query pairs** against human judgments, and also measured how consistent two independent human annotators were with each other under double-blind review:

| Metric | Automated judge vs. humans | Double-blind human ceiling |
|---|---|---|
| 3-level agreement | **86.5%** (κ = 0.84, 95% CI 0.79–0.89) | κ = 0.87 |
| Binary qualified agreement | **93.0%** (κ = 0.88) | κ = 0.88 |
| Continuous score correlation | **r = 0.89** | — |

On binary qualification, the verifier matched human inter-annotator agreement (`κ = 0.88`). On three-level grading, it landed within 0.03 kappa of the human ceiling (`0.84` vs. `0.87`).

We also checked whether the pipeline merely reflected one vendor's model quirks. Across **four different judge models**, pairwise agreement stayed between **87.3% and 91.5%** (`κ = 0.79–0.87`). Once live web evidence carries the factual weight, swapping the underlying judge stops shifting the verdict wildly.

## Three dimensions, because one number hides tradeoffs

A recruiter building a shortlist of ten candidates and a journalist hunting for one exact specialist care about different properties. We track three separate dimensions and compute Overall as their unweighted average—equal weights avoid post-hoc tuning and perform comparably to learned weights in multi-criteria scoring.

**Relevance Precision (padded nDCG@10).** Are the returned people actually right? Standard nDCG normalizes against what a platform returns, letting a cautious tool return three safe bets and score 100%. Our padded variant always assumes ten good results were achievable. Return fewer, pay the penalty.

**Effective Coverage.** Did you find enough right people? This combines task completion rate with qualified yield. A tool that silently returns zero results on 15% of queries gets penalized here, even if its remaining hits are spotless.

**Information Utility.** Can I act on this without opening five more browser tabs? We check profile richness, whether the result explains why the person matches, and whether it provides enough context or contact info for the next step.

## What we tested

We evaluated four deliberately different architectures across **119 queries** in **four languages** (English, Portuguese, Spanish, and Dutch), split into Recruiting (30), B2B Prospecting (32), Expert/Deterministic (28), and Influencer/KOL (29). Every platform ran through the exact same blinded verification pipeline.

| Platform | Architecture | Primary Data Sources |
|---|---|---|
| [Lessie](https://lessie.ai) | Specialized AI search agent | Web, social, professional, academic |
| [Exa](https://exa.ai) | Search API | Structured entity database |
| [Juicebox](https://juicebox.ai) | AI recruiting platform | 800M+ professional profiles |
| [Claude Code](https://claude.ai) | General-purpose AI agent | Web search |

We included Claude Code specifically to test a baseline question: it is a coding agent, not a people-search product, so how far does raw general reasoning plus web search get without domain-specific indexing?

## Results: headline scores vs. scenario breakdown

| Platform | Relevance | Coverage | Utility | **Overall** |
|---|---:|---:|---:|---:|
| **Lessie** | **70.2** | **69.1** | **56.4** | **65.2** |
| Exa | 53.8 | 58.1 | 53.1 | 55.0 |
| Claude Code | 54.3 | 41.1 | 42.7 | 46.0 |
| Juicebox | 44.7 | 41.8 | 50.9 | 45.8 |

Lessie leads second-place Exa by 18.5% overall (65.2 vs. 55.0) and was the only platform with 100% task completion across all 119 queries.

The overall column is still the least revealing part. Look at the scenario split:

| Scenario | Lessie | Exa | Juicebox | Claude Code |
|---|---:|---:|---:|---:|
| Recruiting | **68.2** | 64.7 | 65.7 | 50.5 |
| B2B Prospecting | **60.6** | 55.2 | 51.4 | 43.0 |
| Expert / Deterministic | **70.4** | 61.2 | 44.2 | 57.0 |
| Influencer / KOL | **62.3** | 41.6 | 31.1 | 43.2 |

**Recruiting is a bloodbath.** The top three sit within four points, and Juicebox posts the highest Coverage (75.3) and Utility (55.8) of any platform in any category.

**Influencer/KOL splits the field.** Creators live on Instagram and TikTok, not LinkedIn. Lessie's Relevance Precision (65.2) is 2.45x Juicebox's (26.6), and Juicebox's completion rate drops to 79.3%.

**Claude Code handles factual lookups, then stalls on volume.** On "Find all co-founders of Together AI," it scores 69.6 vs. Lessie's 79.0. Ask for breadth and contact info, and Coverage (41.1) and Utility (42.7) drop off sharply.

**Consistency is the real gap.** Across scenarios, Lessie's Relevance Precision stays in 62.8–79.0; Exa swings 37.4–66.2; Juicebox swings 26.6–66.1. Multi-source fusion matters most the moment a query leaves a single vertical.

Three individual queries made the architectural tradeoffs obvious:

- **Brazilian beauty micro-influencers** (Brazil, beauty/hair, Instagram, 5K–30K followers, high engagement): Lessie 99.1 Relevance (15/15 qualified) vs. Juicebox 22.8 (1/15).
- **Recent Google DeepMind departures:** Lessie 100.0 vs. Exa 37.8. Monthly index refreshes arrive too late.
- **AI Agent startup founders:** Claude Code won Relevance (92.5 vs. Lessie's 78.9), while Lessie led Utility (66.0 vs. 30.2)—a sharp memo versus structured profiles ready for outreach.

## The elephant in the room

Yes—the Lessie team built this benchmark, and Lessie sits at the top of it. Everyone reading an engineering blog should be skeptical of that setup.

Here is what we did to keep it honest: the [evaluation code](https://github.com/LessieAI/people-search-bench), all 119 queries, and the scoring pipeline are open under MIT. Platform identities are stripped before the judge sees any result. We also kept the losses visible: Claude Code beats us on AI startup founders, Juicebox beats us on recruiting Coverage and Utility, and Exa beats us on B2B Utility.

Still, nothing beats third-party runs. The repo includes a [submission guide](https://github.com/LessieAI/people-search-bench/blob/main/docs/submission_guide.md) so external teams can audit or submit their own systems.

## What holds, what doesn't

Decomposing evaluation into live, checkable facts works far better than holistic LLM scoring anywhere an output makes verifiable claims—far beyond people search.

The limits are equally plain: 119 queries is a starting point, not an exhaustive map (we skip academic collaborators, investors, and dozens of other niches). Live web verification cannot grade people with a tiny public footprint. And these platform numbers are a snapshot from early 2026; systems move quickly.

- [GitHub repository (MIT)](https://github.com/LessieAI/people-search-bench)
- [Leaderboard](https://lessie.ai/benchmark)
- [Paper on arXiv (2603.27476)](https://arxiv.org/abs/2603.27476)

In a market where every vendor grades their own homework, we think the right move is to publish the test and let everyone take it.

