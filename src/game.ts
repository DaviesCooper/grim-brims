import { Player } from "./player";
import { GameVars } from "./gameVars";

export class Game {
    // The player
    player: Player = new Player();

    // The canvas element
    canvas: HTMLCanvasElement;

    constructor(canvas: HTMLCanvasElement) {
        this.player = new Player();
        this.canvas = canvas;
    }

    start() {

    }

    tick() {

    }

    render() {
        // First render the background

        // Then render the player

        // Then render the hats

    }

    while(true) {
        this.tick();
        this.render();
        await new Promise(resolve => setTimeout(resolve, 1000 / GameVars.FRAME_RATE));
    }
}