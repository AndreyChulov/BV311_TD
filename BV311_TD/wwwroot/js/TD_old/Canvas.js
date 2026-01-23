import {FieldSize} from "./DataModel/FieldSize.js";
import {Rect} from "./DataModel/Rect.js";

export class Canvas {
    /**
     * 
     * @type {HTMLCanvasElement}
     * @private
     */
    _htmlCanvasElement = undefined
    
    /**
     * 
     * @type {CanvasRenderingContext2D}
     * @private
     */
    _canvasContext = undefined

    /**
     * 
     * @param htmlId {string}
     */
    constructor(htmlId) {
        this._htmlCanvasElement = document.getElementById(htmlId);
        
        if (this._htmlCanvasElement === null || this._htmlCanvasElement === undefined) {
            throw new Error("No canvas element found.");
        }

        const context = this._htmlCanvasElement.getContext('2d');
        
        if (context === null) {
            throw new Error("Can't get canvas context.");
        }
        
        this._canvasContext = context;
    }
    
    get fieldSize(){
        return new FieldSize(this._htmlCanvasElement.width, this._htmlCanvasElement.height);
    }
    
    Init() {
        this._canvasContext.setTransform(1, 0, 0, 1, 100, 100);
        this._canvasContext.rotate((Math.PI/180)*45);
        
        this._canvasContext.rect(-25, -25, 50, 50);
        this._canvasContext.stroke();
    }

    /**
     * @public
     * @function
     */
    Clear(){
        this.ResetTransform()
        this._canvasContext.clearRect(0, 0, this.fieldSize.width, this.fieldSize.height);
    }
    
    ResetTransform() {
        this._canvasContext.resetTransform()
    }

    /**
     * @public
     * @param moveX {number} перемещение начала координат по оси Х в пикселях
     * @param moveY {number} перемещение начала координат по оси Y в пикселях
     * @param angle {number} угол поворота в градусах
     * @function
     */
    GetTransform(moveX, moveY, angle) {
        this.ResetTransform();
        
        this._canvasContext.translate(moveX, moveY);
        this._canvasContext.rotate(angle * Math.PI / 180);
        
        return  this._canvasContext.getTransform();
    }

    /**
     * @public
     * @param transform {DOMMatrix} матрица трансформации, полученная при помощи GetTransform
     * @function
     */
    SetTransform(transform) {
        this._canvasContext.setTransform(transform);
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
        this._canvasContext.font = `${textHeight}px Arial`;
        this._canvasContext.fillStyle = textColor;
        this._canvasContext.fillText(text, 0, 0, textWidth);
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
        this._canvasContext.translate(shadowDistance, shadowDistance);
        this.DrawFilledText(text, shadowColor, textWidth, textHeight);
        this._canvasContext.translate(-shadowDistance, -shadowDistance);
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
        this._canvasContext.drawImage(
            image, 
            sourceRect.left, sourceRect.top, sourceRect.width, sourceRect.height,
            0, 0, targetWidth, targetHeight);
    }
}