import { Body } from "../model/body";

export class Renderer {
    private ctx: CanvasRenderingContext2D;
    private canvas: HTMLCanvasElement;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        const ctxOptional = canvas.getContext("2d");

        if (!ctxOptional) {
            throw Error("Canvas context is null.");
        }

        this.ctx = ctxOptional;
    }

    clear() {
        this.ctx.fillStyle = "black";
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawBody(body: Body) {
        this.ctx.fillStyle = body.isStatic ? "red" : "white";
        const flippedY = this.canvas.height - body.y - body.height;
        this.ctx.fillRect(body.x, flippedY, body.width, body.height);
    }

    drawBodies(bodyList: Body[]) {
        bodyList.forEach(b => this.drawBody(b));
    }

    drawText(text: string, x: number = 10, y: number = 20) {
        this.ctx.fillStyle = "#888";
        this.ctx.font = "12px monospace";
        this.ctx.fillText(text, x, y);
    }
}
