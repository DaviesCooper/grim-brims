import { HatType, HatTypeData } from "./hatTypes";
import { GameVars } from "./gameVars";
import { Vector2 } from "./vector2";

export class Hat {

    // Radians
    angle: number;
    angularVelocity: number;
    momentOfInertia: number = 0;
    type: HatType;

    bottomPosition: Vector2 = new Vector2(0, 0);
    topPosition: Vector2 = new Vector2(0, 0);
    midPosition: Vector2 = new Vector2(0, 0);

    // Used only for calculating torque during update
    torqueAccumulator: number = 0;


    constructor(type: HatType, angle: number, angularVelocity: number) {
        this.type = type;
        this.angle = angle;
        this.angularVelocity = angularVelocity;
    }

    /**
     * Updates the hat's position based on the hat belows position alongside the current angle
     * @param hatBelow - The hat below
     * @returns The top position of this hat
     */ 
    updateTorque(hatBelow: Hat | undefined, acceleration: number): Hat {    
        // Get the hat's data
        const Data = HatTypeData[this.type];
        const halfLength = Data.length * 0.5;

        // Gravity
        const ext = -Data.mass * GameVars.GRAVITY * halfLength * Math.sin(this.angle);
        // Base acceleration
        const base = -Data.mass * acceleration * halfLength * Math.cos(this.angle);
        // Wind
        const wind = GameVars.WIND_FORCE * halfLength * Math.cos(this.angle);

        this.torqueAccumulator += ext + base + wind;

        if(hatBelow) {
            const relativeAngle = this.angle - hatBelow.angle;
            const relativeAngularVelocity = this.angularVelocity - hatBelow.angularVelocity;

            // Torque from the hat below
            const torque = -GameVars.STIFFNESS * relativeAngle - GameVars.DAMPING * relativeAngularVelocity;
            
            this.torqueAccumulator += torque;

            // Have to remove the equal and opposite torque from the hat below
            hatBelow.torqueAccumulator -= torque;
        }
        return this;
    }

    /**
     * Updates the hat's angles based on the torque accumulator
     * @param deltaTime - The time step
     */
    updateAngles(deltaTime: number){
        if (this.momentOfInertia <= 0)
            this.momentOfInertia = 0.00001;

        const angularAcceleration = (this.torqueAccumulator / this.momentOfInertia) * deltaTime;
        const dragMultiplier = 1 / (1  + GameVars.DRAG * deltaTime);

        this.angularVelocity = (this.angularVelocity + angularAcceleration) * dragMultiplier;
        this.angle = (this.angle + this.angularVelocity * deltaTime) % (2 * Math.PI);
    }

    /**
     * Updates the hat's kinematics based on the hat below's position
     * @param hatBelow - The hat below
     */
    updateKinematics(basePosition: Vector2){
        const Data = HatTypeData[this.type];
        this.bottomPosition = basePosition;
        this.topPosition = this.bottomPosition.add(Vector2.direction(this.angle).scale(Data.length));
        this.midPosition = this.bottomPosition.add(Vector2.direction(this.angle).scale(Data.length * 0.5));
    }

}