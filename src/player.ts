import { Hat } from "./hat";
import { GameVars } from "./gameVars";
import { HatType } from "./hatTypes";
import { Vector2 } from "./vector2";

export class Player {

    // 0 is center of screen, - is left, + is right
    position: number = 0;
    hats: Hat[] = [new Hat(HatType.Cowboy, 0, 0)];


    baseVelocity: number = 0;
    prevBaseVelocity: number = 0;

    constructor() {
    }

    /**
     * @param deltaTime - The time step
     * @param dir - The direction to move in (the further away from the center of the screen, the greater the value, - for left, + for right)
     */
    tick(deltaTime: number, dir: number) {
        // Update the base position
        const velocity = dir * GameVars.ACCELERATION * deltaTime;
        const frictionMultiplier = 1 / (1 + GameVars.FRICTION * deltaTime);
        this.baseVelocity = (this.baseVelocity + velocity) * frictionMultiplier;
        this.position += this.baseVelocity * deltaTime;

        // Physics update
        const baseAcceleration = (this.baseVelocity - this.prevBaseVelocity) / deltaTime;
        this.prevBaseVelocity = this.baseVelocity;



        // We only ever care about the ten most recent hats. 
        // Otherwise the game becomes impossible for the screen width
        const toUse = this.hats.slice(-10)

        // Clear hat accumulators (last 10 hats, or all if fewer)
        for (let i = 0; i < toUse.length; i++) {
            // Compiler is too stupid to understand that the index is always valid
            const hat = toUse[i]!;
            hat.torqueAccumulator = 0;
        }

        // Update the torque for each hat
        for (let i = 0; i < toUse.length; i++) {
            // Compiler is too stupid to understand that the index is always valid
            const hat = toUse[i]!;
            hat.updateTorque(toUse[i - 1], baseAcceleration);
        }

        // Update the kinematics for each hat
        for (let i = 0; i < toUse.length; i++) {
            // Compiler is too stupid to understand that the index is always valid
            const basePos = toUse[i-1]?.topPosition || new Vector2(this.position, 0);
            toUse[i]!.updateKinematics(basePos);
        }


    }


}