import { RigidBody } from "./model/body";
import { PhysicsEngine } from "./physics/physicsEngine";
import { Renderer } from "./render/renderer";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
if (!canvas) {
    throw Error("Canvas element is missing!");
}

const toggleBtn = document.getElementById("toggleBtn") as HTMLButtonElement;
toggleBtn.addEventListener("click", togglePause);

const resetBtn = document.getElementById("resetBtn") as HTMLButtonElement;

let isRunning = true;
const renderer = new Renderer(canvas);
const physics = new PhysicsEngine();

const bodies = [
    new RigidBody({
        id: "char",
        x: 200,
        y: 250,
        height: 40,
        width: 20,
        vx: 30,
        vy: 0,
        restitution: 0.8,
    }),
];

let frameNumber = 1;
let lastTime = performance.now();

function renderLoop() {
    const currentTime = performance.now();
    const dt = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    if (!isRunning) {
        renderer.drawText(`PAUSED`, canvas.width / 2);
        console.log("Engine Paused. Skipping Frame");
        requestAnimationFrame(renderLoop);
        return;
    }

    console.log(`Rendering Frame: ${frameNumber++}`);
    console.debug(`dt: ${dt}`);

    physics.update(bodies, dt);
    physics.resolveCollisions(bodies);

    renderer.clear();
    renderer.drawBodies(bodies);
    renderer.drawText(`Bodies: ${bodies.length}`, canvas.width / 2);

    requestAnimationFrame(renderLoop);
}

function togglePause() {
    isRunning = !isRunning;
}

function resetCanvas() {}

console.log("Renderer test initialized");
renderLoop();
