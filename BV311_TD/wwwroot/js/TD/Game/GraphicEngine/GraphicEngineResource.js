import { AbstractResource } from "../Base/AbstractResource.js";
import { Canvas } from "../../Canvas.js";
import { Rect } from "../../DataModel/Rect.js";

/**
 * @abstract абстрактный класс для работы с отображением элемента сцены
 */
export class GraphicEngineResource extends AbstractResource {
    /**
     * @type {Canvas}
     * @private
     */
    _canvas;

    /**
     * 
     * @param percentRect {Rect}
     * @param canvas {Canvas}
     */
    constructor(percentRect, canvas) {
        super();
        
        if (this.constructor === GraphicEngineResource) {
            throw new Error(`${typeof this} is abstract class and can not be initialized`);
        }
        
        this._canvas = canvas;
        this.fieldSize = canvas.fieldSize;
        this.resourceRectPercents = percentRect;
    }

    Draw(){
        this._PrepareDraw();
        this._OnDraw();
    }

    _PrepareDraw(){
        throw new Error("prepareDraw cannot be called in abstract class");
    }
    
    
    _OnDraw(){
        throw new Error("onDraw cannot be called in abstract class");
    }
    
    OnDraw() {
        this._PrepareDraw();
        this._OnDraw();
    }
}