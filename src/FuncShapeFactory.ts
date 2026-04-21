import {Circle, Square, Rectangle, Shape } from "./Shape.ts"

// Functional programming approach to the Factory Design Pattern
export const shapeCreator = (shapeName: string): Shape => {
        switch (shapeName.toLowerCase()) {
            case 'circle':
                return new Circle();
                break;
            case 'square':
                return new Square();
                break;
            case 'rectangle':
                return new Rectangle();
                break;
            default:
                throw Error("Not a valid Shape!");
        }
}
