import { JSX } from "react";
import {Circle, Rectangle, Shape, Square} from "./Shape.ts";

// A fully functional approach does not use classes
export const drawShape = (shapeName: Shape): JSX.Element => {

    if (shapeName instanceof Circle) {
        return <div>shapeDraw(Circle) drew a circle</div>;
    } else if (shapeName instanceof Square) {
        return <div>shapeDraw(Square) drew a square</div>;
    } else if (shapeName instanceof Rectangle) {
        return <div>shapeDraw(Rectangle) drew a rectangle</div>;
    }
    throw Error("Not a valid Shape!");
};

type ShapeDrawProps = {
    shape: Shape;
};

// A fully functional approach using React tags and props
export function ShapeDraw(props: ShapeDrawProps): JSX.Element {
    const shapeName: Shape = props.shape;
    if (shapeName instanceof Circle) {
        return <div>shapeDraw(Circle) drew a circle<br/></div>;
    } else if (shapeName instanceof Square) {
        return <div>shapeDraw(Square) drew a circle<br/></div>;
    } else if (shapeName instanceof Rectangle) {
        return <div>shapeDraw(Rectangle) drew a circle<br/></div>;
    }
    throw Error("Not a valid Shape!");
}
interface ShapeDrawAllProps {
    shapeList: Shape[];
}
export function ShapeDrawAll(props: ShapeDrawAllProps) {
    const myShapeList: Shape[] = props.shapeList;
    return <>
        {myShapeList.map((shape: Shape) =>
            <li>{shape.draw()}</li>)
        }
    </>
}

