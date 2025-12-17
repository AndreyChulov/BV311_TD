import {Rect} from "./Rect.js";

export class AssetSettings {
    /**
     * Путь к картинке от wwwroot
     * @type {string}
     * @private
     */
    _imagePath;
    /**
     * Исходная область картинки для копирования
     * @type {Rect}
     * @private
     */
    _sourceRect;

    /**
     * Путь к картинке от wwwroot
     * @return {string}
     * @public
     */
    get imagePath() {
        return this._imagePath;
    }

    /**
     * Исходная область картинки для копирования
     * @return {Rect}
     * @public
     */
    get sourceRect() {
        return this._sourceRect;
    }

    /**
     * 
     * @param imagePath {string} - Путь к картинке от wwwroot
     * @param sourceLeft {number} - Исходная область картинки для копирования (left)
     * @param sourceRight {number} - Исходная область картинки для копирования (right)
     * @param sourceTop {number} - Исходная область картинки для копирования (top)
     * @param sourceBottom {number} - Исходная область картинки для копирования (bottom)
     */
    constructor(imagePath, 
                sourceLeft, sourceRight, sourceTop, sourceBottom) {
        this._imagePath = imagePath;
        this._sourceRect = new Rect(sourceLeft, sourceRight, sourceTop, sourceBottom);
    }
}