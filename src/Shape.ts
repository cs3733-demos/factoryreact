export interface Shape {
    draw(): string;
}

export class Rectangle implements Shape {
    public draw(): string {
        return("Rectangle.draw() method drew a rectangle");
    }
}
export class Square implements Shape {
    public draw(): string {
        return("Square.draw() method drew a square");
    }
}

export class Circle implements Shape {
    public draw(): string {
        return("Circle.draw() method drew a circle");
    }
}