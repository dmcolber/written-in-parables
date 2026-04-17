# Storytelling Skill

## Objective
Transform static text into high-fidelity, dynamic visual narratives using advanced animation techniques and semantic parsing. This skill is inspired by elite motion design (joseph-san.com) and interactive illustration (thejacketcirclegame.maxmara.com).

## Core Competencies

### 1. Narrative-to-Motion Parsing
- **Skill**: Analyze a raw script to identify emotional shifts, atmospheric cues, and visual beats.
- **Implementation**:
    - Separate **Dialogue** (narrative overlays) from **Visual Cues** (camera movements, background swaps).
    - Map tone keywords (e.g., "haunting", "electric", "melancholic") to specific animation presets (e.g., flicker/glitch vs. soft parallax).
    - Identify "Camera Directions" implicitly in the text (e.g., "The city stretched out before him" → wide pan).

### 2. Cinematic Motion Orchestration
- **Skill**: Use GSAP and Three.js to create weighted, purposeful animations.
- **Techniques**:
    - **WebGL Camera Scrubbing**: Map scroll position to a 3D fly-through or camera path.
    - **Atmospheric Layering**: Dynamically inject SVG particles (embers, dust, falling petals) that react to the narrative flow.
    - **Living Sketch Aesthetic**: Combine hand-drawn illustrations with smooth digital transitions and multi-layered parallax.
    - **Flicker & Glitch Materialization**: Use high-end CSS/JS effects to "reveal" text and characters in futuristic or high-tension scenes.

### 3. Dynamic Visual Narrative Layout
- **Skill**: Design layouts that feel like a "living story" rather than a webpage.
- **Principles**:
    - **Discovery-Based Interaction**: Use interactive hotspots to trigger narrative branches.
    - **Scroll-Scrubbed Timelines**: Ensure every pixel of scroll equates to a meaningful change in the visual state.
    - **Non-Monolithic Frames**: Break the standard "box" model to let illustrations breathe across the viewport.

### 4. Technical Implementation
- **Stack**: React 19, GSAP 3 (ScrollTrigger), Three.js (if 3D needed), CSS Variables for tone-based color washes.
- **Optimization**: Use `gsap.context()` for clean lifecycle management and ensure 60fps performance even with complex particle overlays.

## Execution Directive
"Do not just display a story; perform it. Every transition should feel emotionally weighted. Every scroll should feel like traveling through a living illustration."
