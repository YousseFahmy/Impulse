/**
 * Represents a rigid body in the physics simulation.
 * Uses AABB (axis-aligned bounding box) for simplicity.
 */
export interface Body {
    id?: string;
    x: number;
    y: number;
    width: number;
    height: number;
    vx: number;
    vy: number;
    mass?: number;
    restitution?: number; // bounciness (0-1)
    friction?: number; // 0-1
    isStatic?: boolean; // immovable (for floors, walls)
}

export class RigidBody implements Body {
    id: string;
    x: number;
    y: number;
    vx: number;
    vy: number;
    width: number;
    height: number;
    mass: number;
    restitution: number;
    friction: number;
    isStatic: boolean;

    constructor(config: Body) {
        this.id = config.id ?? (Math.random() * 1000).toString();
        this.x = config.x;
        this.y = config.y;
        this.width = config.width;
        this.height = config.height;
        this.vx = config.vx;
        this.vy = config.vy;
        this.mass = config.mass ?? 1;
        this.restitution = config.restitution ?? 0.6;
        this.friction = config.friction ?? 0.02;
        this.isStatic = config.isStatic ?? false;
    }
}
