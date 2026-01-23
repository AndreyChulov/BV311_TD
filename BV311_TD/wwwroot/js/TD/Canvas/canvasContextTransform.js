export class CanvasContextTransform {
    /**
     * @type {CanvasRenderingContext2D}
     * @private
     */
    _htmlCanvasContext;

    /**
     *
     * @param {CanvasRenderingContext2D} canvasContext
     * @throws Error if !canvasContext
     */
    constructor(canvasContext) {
        if (!canvasContext)
            throw new Error('Canvas context not specified');

        this._htmlCanvasContext = canvasContext;
    }
    
    ResetTransform() {
        this._htmlCanvasContext.resetTransform()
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

        this._htmlCanvasContext.translate(moveX, moveY);
        this._htmlCanvasContext.rotate(angle * Math.PI / 180);

        return  this._htmlCanvasContext.getTransform();
    }

    /**
     * @public
     * @param transform {DOMMatrix} матрица трансформации, полученная при помощи GetTransform
     * @function
     */
    SetTransform(transform) {
        this._htmlCanvasContext.setTransform(transform);
    }
}