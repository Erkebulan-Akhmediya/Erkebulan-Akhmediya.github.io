# Project Improvement Plan: Олимп-5

## Overview
Олимп-5 is a mathematics training application for 5th-grade students. It uses a gamified approach with "islands" (topics), XP, ranks, and badges to guide students through olympiad preparation.

## Top 5 Improvements

### 1. Persistence Layer Upgrade
**Problem:** Currently uses `localStorage`, which is prone to accidental deletion, browser cache clearing, and lacks cross-device synchronization.
**Plan:**
- Implement an optional Cloud Save feature using a lightweight backend (e.g., Firebase or a simple REST API).
- Add a "Backup/Restore" feature via JSON file exports/imports to allow users to move their progress manually.

### 2. Enhanced Content Management
**Problem:** Problems and theory are hardcoded in `js/data.js`. Adding new content requires code changes and redeployment.
**Plan:**
- Move data to an external `data.json` file fetched at runtime.
- Create a simple JSON schema for tasks to allow easier auditing and expansion by educators.
- Implement "Difficulty-based" problem shuffling instead of a fixed order.

### 3. Interactive Theory and Learning
**Problem:** Theory is presented as static HTML text. For 5th graders, interactive examples are more effective.
**Plan:**
- Replace static theory blocks with "Interactive Lessons" where students solve a mini-problem *inside* the theory section before proceeding to the island.
- Add "Visual Hints" (dynamic SVG animations) for geometric and logic problems.

### 4. Advanced Analytics for Teachers/Parents
**Problem:** Progress is only visible to the user. There is no way to identify specific weaknesses across multiple topics.
**Plan:**
- Create a "Progress Report" view that visualizes the percentage of solved problems per topic.
- Implement a "Heatmap" of errors (which problems are most frequently missed).
- Generate a shareable "Certificate of Completion" (PDF/Image) with a breakdown of strengths.

### 5. UI/UX Accessibility and Polish
**Problem:** While the UI is clean, it relies heavily on custom implementations for modals and toasts. Some accessibility markers are missing.
**Plan:**
- Implement a more robust state management system to replace the global `S` object and manual `paint()` calls.
- Improve keyboard navigation for the numeric keypad.
- Add "Dark Mode" support to reduce eye strain during long study sessions.

## Implementation Roadmap
1. **Phase 1 (Core):** Transition to `data.json` and implement JSON Backup/Restore.
2. **Phase 2 (Learning):** Introduce interactive theory elements and visual hints.
3. **Phase 3 (Analytics):** Build the Progress Report and Certificate generation.
4. **Phase 4 (UX):** Refactor state management and implement Dark Mode.
5. **Phase 5 (Cloud):** Integrate cloud synchronization.
