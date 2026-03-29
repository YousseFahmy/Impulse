# Impulse

A 2D physics engine built from scratch in TypeScript. Learning project exploring rigid body dynamics, collision detection, and constraint resolution.

## Overview

Impulse is a minimal, educational physics engine designed to understand how game engines handle physics under the hood. It implements gravity, velocity-based movement, AABB collision detection, and impulse-based collision response—all without external physics libraries.

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

```bash
git clone https://github.com/YousseFahmy/impulse.git
cd impulse
npm install
```

### Development

Start the dev server with hot reload:

```bash
npm run dev
```

Opens automatically at `http://localhost:3000`.

### Build

```bash
npm run build
```

Outputs to `dist/`.

## Architecture

### Game Loop

Each frame:

1. **Update:** Apply gravity, damping, update velocity and position
2. **Resolve Collisions:** Detect overlaps, bounce bodies, clamp to bounds
3. **Render:** Draw all bodies to canvas

### Physics Engine

- **Gravity:** Applied as acceleration (`vy -= gravity * dt`)
- **Damping:** Per-frame velocity decay to simulate air resistance

### Coordinate System

- Origin: **bottom-left** (Y-axis flipped in renderer)
- X increases rightward, Y increases upward
- Gravity pulls downward (negative Y)

## Tweakable Parameters

In `src/physics.ts`:

```typescript
gravity: number = 10; // Downward acceleration (pixels/sec²)
damping: number = 0.99; // Per-frame velocity decay
terminalVelocity: number = 400; // Max fall speed
```

In `src/body.ts` (per-body):

```typescript
restitution: number = 0.6; // Bounciness (0 = no bounce, 1 = perfect bounce)
friction: number = 0.02; // Horizontal resistance (reserved for future use)
mass: number = 1; // Currently unused; for future impulse-based response
```
