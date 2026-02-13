export default class Point {
    /**
     * @type {number}
     * @private
     */
    _x;
    /**
     * @type {number}
     * @private
     */
    _y;

    /**
     * Координата точки X
     * @returns {number}
     */
    get x() { return this._x; }

    /**
     * Координата точки Y
     * @returns {number}
     */
    get y() { return this._y; }

    /**
     * Координаты точки
     * @param {number} x
     * @param {number} y
     */
    constructor(x, y) {
        this._x = x;
        this._y = y;
    }
}