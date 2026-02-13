import canvasValidator from "./canvasValidator.js";
import { Canvas } from "./canvas.js";

class CanvasProvider {
    /**
     * проверка канваса на ошибки
     * @type {CanvasValidator}
     * @private
     */
    _canvasValidator = canvasValidator;
    /**
     * Функционал канваса
     * @type {Canvas | null}
     * @private
     */
    _canvas = null;

    /**
     * Возвращает инициализированный канвас или кидает ошибку
     * @returns {Canvas}
     */
    get canvas() {
        this._canvasValidator.validateNotNull(this._canvas);
        return this._canvas;
    }
    
    /**
     * Инициализация канваса в игре
     * @param {string | null} canvasId
     */
    initializeCanvas(canvasId){
        this._canvasValidator.validateInDom(canvasId);
        this._canvas = new Canvas(canvasId);
        this._canvasValidator.validateNotNull(this._canvas);
    }
}

export default CanvasProvider = new CanvasProvider();