import {FieldSize} from "../DataModel/FieldSize.js";
import CanvasContext from "./canvasContext.js";

export class Canvas {
    /**
     * 
     * @type {HTMLCanvasElement}
     * @private
     */
    _htmlCanvasElement = undefined
    
    /**
     * 
     * @type {CanvasContext}
     * @private
     */
    _canvasContext = undefined

    get canvasContext() { 
        return this._canvasContext; 
    }
    
    /**
     * 
     * @param htmlId {string}
     * @throws Error if context === null
     */
    constructor(htmlId) {
        this._htmlCanvasElement = document.getElementById(htmlId);
        
        const context = this._htmlCanvasElement.getContext('2d');
        
        if (context === null) {
            throw new Error("Can't get canvas context.");
        }
        
        this._canvasContext = new CanvasContext(context);
    }
    
    get fieldSize(){
        return new FieldSize(this._htmlCanvasElement.width, this._htmlCanvasElement.height);
    }
    
}