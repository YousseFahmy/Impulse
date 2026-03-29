import { GMath } from "../libs/math";
import { RigidBody } from "../model/body";

export class PhysicsEngine {
    gravity: number = 800;
    damping: number = 0.999;
    terminalVelocity: number = 400;

    /**
     * Apply forces and update velocities/positions
     */
    update(bodies: RigidBody[], dt: number) {
        bodies.forEach(b => {
            console.log(`Updating body: ${b.id}.`);

            if (b.isStatic) return;

            // Gravity
            if (b.y > 0) b.vy -= this.gravity * dt;

            // Dampen Velocities
            b.vx *= this.damping;
            b.vy *= this.damping;
            b.vy = GMath.clamp(b.vy, -this.terminalVelocity, this.terminalVelocity);

            // Movement
            b.x += b.vx * dt;
            b.y += b.vy * dt;
        });
    }

    /**
     * Detect and resolve collisions between all bodies
     */
    resolveCollisions(bodies: RigidBody[]) {
        // TODO: For now, just clamp bodies to world bounds
        // Later we'll add AABB collision detection here
        this.clampToBounds(bodies, 800, 400);
    }

    /**
     * Keep bodies within world bounds (walls and floor)
     */
    clampToBounds(bodies: RigidBody[], width: number, height: number) {
        bodies.forEach(body => {
            console.log(`Preclamping state for ${body.id}: x[${body.x}], y[${body.y}], vx[${body.vx}], vy[${body.vy}]`);

            if (body.x < 0) {
                body.x = 0;
                body.vx *= -body.restitution;
            }

            if (body.x + body.width > width) {
                body.x = width - body.width;
                body.vx *= -body.restitution;
            }

            if (body.y < 1) {
                body.y = 0;

                if (body.vy < -30) {
                    body.vy *= -body.restitution;
                } else {
                    body.vy = 0;
                }
            }

            if (body.y + body.height > height) {
                body.y = height - body.height;
                body.vy *= -body.restitution;
            }

            body.vx = GMath.converge(body.vx, 0, 10);
            body.vy = GMath.converge(body.vy, 0, 10);

            console.log(`Final state for ${body.id}: x[${body.x}], y[${body.y}], vx[${body.vx}], vy[${body.vy}]`);
        });
    }
}
