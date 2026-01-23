import canvasProvider from "./Canvas/canvasProvider";

class TD {
    /**
     * 
     * @type {CanvasProvider}
     * @private
     */
    _canvasProvider = canvasProvider;

    /**
     * 
     * @param {string | null} canvasId
     */
    setCanvas(canvasId) {
        this._canvasProvider.initializeCanvas(canvasId);
    }
    
    getCanvas() {
        return this._canvasProvider.canvas;
    }
}

export default TD = new TD();