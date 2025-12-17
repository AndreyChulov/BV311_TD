import { ResourcesCollection } from "./ResourcesCollection.js";
import { Rect } from "../../DataModel/Rect.js";
import { Canvas } from "../../Canvas.js";

export class BaseGameModel {
    /**
     * 
     * @type {ResourcesCollection}
     * @private
     */
    __resourcesCollection = ResourcesCollection.Create();
    /**
     * @type {DOMMatrix}
     * @private
     */
    __baseTransform;
    /**
     * @type {Rect}
     * @private
     */
    __baseRect;
    /**
     * @type {Canvas}
     * @private
     */
    __canvas;

    /**
     * @returns {ResourcesCollection}
     * @public
     */
    get resourcesCollection() {
        return this.__resourcesCollection;
    }

    /**
     * @public
     * @returns {DOMMatrix}
     */
    get baseTransform() {
        return this.__baseTransform;
    }

    /**
     * @public
     * @returns {Rect}
     */
    get baseRect() {
        return this.__baseRect;
    }

    /**
     * @public
     * @returns {Canvas}
     */
    get canvas() {
        return this.__canvas;
    }

    /**
     * @constructor
     * @param baseTransform {DOMMatrix}
     * @param rect {Rect}
     * @param canvas {Canvas}
     */
    constructor(baseTransform, rect, canvas) {
        this.__baseTransform = baseTransform;
        this.__baseRect = rect;
        this.__canvas = canvas;
    }

    /**
     * @param baseTransform {DOMMatrix}
     * @param rect {Rect}
     * @param canvas {Canvas}
     * @returns {BaseGameModel}
     * @constructor
     */
    static Create(baseTransform, rect, canvas) {
        return new BaseGameModel(baseTransform, rect, canvas);
    }
}