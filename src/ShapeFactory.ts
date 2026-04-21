import {Circle, Square, Rectangle, Shape } from "./Shape.ts";

export class ShapeFactory {
    public getShape(shapeType: string): Shape {
        switch (shapeType.toLowerCase()) {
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
}
