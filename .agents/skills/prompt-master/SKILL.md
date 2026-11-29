---
name: prompt-master
description: >-
  Extracts intent across 9 dimensions before acting, translates short or ambiguous
  requests into accurate load-bearing execution plans or prompts (referencing
  nidhinjs/prompt-master), enforces domain psychology & visual context matching,
  and prevents vague guessing or wasted turns. Use automatically on creative,
  architectural, visual, or prompt-generation requests, or when a user gives a
  brief instruction requiring high precision on the first attempt.
---

# Prompt Master & Intent Extraction (`/prompt-master`)

Grounded in the core discipline of [`nidhinjs/prompt-master`](https://github.com/nidhinjs/prompt-master):
> *"The best prompt is not the longest. It is the one where every word is load-bearing."*

Use this skill to decode what the user **actually needs**—both when crafting prompts for external AI tools and when interpreting the user's own concise prompts inside Antigravity.

## 1. Silent 9-Dimension Intent Extraction (Always First)
Before writing code, generating media, or drafting a prompt, extract these 9 dimensions silently from the codebase and user request:
1. **Task:** Convert vague verbs ("make it interactive", "make it look good") into exact operations.
2. **Target Medium / Tool:** Codebase framework (e.g., Angular vs React), WebGL/CSS, image generator, Flow video, etc.
3. **Output Format:** Interactive app, static visual, copyable prompt, architectural plan.
4. **Constraints:** Non-negotiable factual rules, zero invented claims, design system bounds, performance budgets.
5. **Input:** Existing workspace files, resume `.tex`, API schemas, reference images.
6. **Context & History:** Prior user feedback, corrections, rejected anti-patterns, current git state.
7. **Audience & Psychology:** Who is viewing this (recruiter, executive management, PM, general visitor) and what feeling/conviction should it trigger cleanly without hype?
8. **Success Criteria:** Binary checks (renders visibly on laptop AND mobile, 0 console errors, 0 horizontal overflow, verified facts only).
9. **Examples / Reference Lock:** Ground style and visual structure to concrete references without cloning third-party branding.

## 2. Targeted Clarification Rule
- If critical factual info, scope boundaries, or conflicting truth sources exist in the repo, **ask at most 3–4 crisp multiple-choice questions upfront** (via `ask_question`) instead of guessing.
- Never extrapolate unverified metrics, job titles, team sizes, or project descriptions when files disagree.

## 3. Prompt Construction Rules (When Writing External Prompts)
1. Confirm or detect the target AI tool cleanly (`Gemini`, `ChatGPT`, `Claude`, `Cursor`, `Midjourney`, `Google Flow`, image generators).
2. Prefer simple, high-signal techniques: explicit role, concrete constraints, grounded anchors, exact visual descriptors, negative bounds, and clear "Done When" criteria.
3. Avoid speculative meta-reasoning fluff ("Mixture of Experts", "Tree of Thought", or requesting hidden reasoning traces).
4. For **Image / Video Generators**:
   - Lock **Style, Lighting, Palette, Framing, Negative Prompt (zero garbled text, zero neon clutter)** early.
   - Always anchor recurring human subjects to a canonical **Character Reference Sheet** first so face, hair, clothing, and proportions never drift across scenes.

## 4. Verification Gate
- After executing a decoded request, check rendered output against the original human intent ("Does the laptop user see the animated scene immediately?" "Are facts 100% authentic?"), not merely whether compilation passed.
