import './App.css'
import {Shape} from "./Shape.ts"
import { ShapeFactory } from "./ShapeFactory.ts"
import { shapeCreator } from "./FuncShapeFactory.ts"
import { drawShape, ShapeDraw, ShapeDrawAll } from "./FullyFuncFactory.tsx";

function App() {
    // Object-oriented factory design pattern
    const shapeFactory: ShapeFactory | null = new ShapeFactory(),
        myCircle: Shape | null = shapeFactory.getShape("circle"),
        myRectangle: Shape | null = shapeFactory.getShape("Rectangle"),
        mySquare: Shape | null = shapeFactory.getShape("SQUARE");

    // Functional programming factory design pattern
    const funcCircle: Shape = shapeCreator("circle"),
        funcSquare: Shape = shapeCreator("Square"),
        funcRectangle: Shape = shapeCreator("Rectangle");

    return (
    <>
        <h1>Factory Design Pattern - OO and FP</h1>
        <h2>Object-Oriented Factory Design Pattern</h2>
            {myCircle.draw()}
            <br/> {myRectangle.draw()}
            <br/> {mySquare.draw()}


        <h2>Functional Programming Factory Design Pattern</h2>
            {funcCircle.draw()}
            <br/> {funcRectangle.draw()}
            <br/> {funcSquare.draw()}


        <h2>Fully Functional Programming</h2>
            {drawShape(myCircle)}
            <br />{drawShape(myRectangle)}
            <br />{drawShape(mySquare)}


        <h2>Fully Functional Programming using React tags</h2>
            <ShapeDraw shape={myCircle}></ShapeDraw>
            <ShapeDraw shape={mySquare}></ShapeDraw>
            <ShapeDraw shape={myRectangle}></ShapeDraw>

        <h2>Draw all</h2>
            <ShapeDrawAll shapeList={[myRectangle, myCircle, mySquare]}></ShapeDrawAll>
    </>
    );
}

export default App
