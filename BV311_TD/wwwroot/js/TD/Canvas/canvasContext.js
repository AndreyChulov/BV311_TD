import {CanvasContextTransform} from "./canvasContextTransform.js";

export default class CanvasContext {
    /**
     * @type {CanvasRenderingContext2D}
     * @private 
     */
    _htmlCanvasContext;
    /**
     * @type {CanvasContextTransform}
     * @private
     */
    _canvasContextTransform;

    get canvasContextTransform() {
        return this._canvasContextTransform;
    }
    
    /**
     * 
     * @param {CanvasRenderingContext2D} canvasContext
     * @throws Error if !canvasContext
     */
    constructor(canvasContext) {
        if (!canvasContext)
            throw new Error('Canvas context not specified');
        
        this._htmlCanvasContext = canvasContext;
        this._canvasContextTransform = new CanvasContextTransform(canvasContext);
    }

    /*Init() {
        this._htmlCanvasContext.setTransform(1, 0, 0, 1, 100, 100);
        this._htmlCanvasContext.rotate((Math.PI/180)*45);

        this._htmlCanvasContext.rect(-25, -25, 50, 50);
        this._htmlCanvasContext.stroke();
    }*/

    /**
     * @public
     * @function
     */
    Clear(){
        this._canvasContextTransform.ResetTransform()
        this._htmlCanvasContext.clearRect(0, 0, this.fieldSize.width, this.fieldSize.height);
    }

    /**
     * @public
     * @param text {string} текст для отображения
     * @param textColor {string} цвет текста
     * @param textWidth {number} ширина для отображения
     * @param textHeight {number} высота для отображения
     * @function
     */
    DrawFilledText(text, textColor, textWidth, textHeight) {
        this._htmlCanvasContext.font = `${textHeight}px Arial`;
        this._htmlCanvasContext.fillStyle = textColor;
        this._htmlCanvasContext.fillText(text, 0, 0, textWidth);
    }

    /**
     * @public
     * @param text {string} текст для отображения
     * @param textColor {string} цвет текста
     * @param shadowColor {string} цвет тени
     * @param textWidth {number} ширина для отображения
     * @param textHeight {number} высота для отображения
     * @param shadowDistance {number} расстояние тени
     * @function
     */
    DrawFilledShadowedText(text, textColor, shadowColor, textWidth, textHeight, shadowDistance) {
        this._htmlCanvasContext.translate(shadowDistance, shadowDistance);
        this.DrawFilledText(text, shadowColor, textWidth, textHeight);
        this._htmlCanvasContext.translate(-shadowDistance, -shadowDistance);
        this.DrawFilledText(text, textColor, textWidth, textHeight);
    }

    /**
     * Рисует картинку
     * @param image {HTMLImageElement} - загруженная каритнка для отображения
     * @param sourceRect {Rect} - исходная область копирования в канвас
     * @param targetWidth {number} - целевая ширина отображения относительно [0, 0]
     * @param targetHeight {number} - целевая высота отображения относительно [0, 0]
     * @public
     */
    DrawImage(image, sourceRect, targetWidth, targetHeight) {
        this._htmlCanvasContext.drawImage(
            image,
            sourceRect.left, sourceRect.top, sourceRect.width, sourceRect.height,
            0, 0, targetWidth, targetHeight);
    }
}

