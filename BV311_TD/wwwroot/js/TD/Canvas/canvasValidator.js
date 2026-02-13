import {Canvas} from "./canvas.js";

class CanvasValidator {
    /**
     * 
     * @type {Canvas | null}
     * @param canvas
     * @throws Error if canvas == null
     */
    validateNotNull(canvas) {
        if (canvas == null) 
            throw new Error("Canvas cannot be undefined!");
    }

    /**
     * 
     * @type {string | null}
     * @param canvasId
     * @throws Error if canvasId == null
     * @throws Error if canvasId.trim() === ""
     * @throws Error if element == null
     * @throws Error if !isCanvasElement
     */
    validateInDom(canvasId) {
        if (canvasId == null || canvasId.trim() === "") 
            throw new Error("Canvas ID cannot be undefined!");
        
        const element = document.getElementById(canvasId);
        if (element == null)
            throw new Error(`Element with ID [${canvasId}] is not found on page`);
        
        const isCanvasElement = element instanceof HTMLCanvasElement;
        
        if (!isCanvasElement)
            throw new Error(`Element with ID [${canvasId}] is not a canvas on page`);
    }
}

export default CanvasValidator = new CanvasValidator();