import {Canvas} from "./Canvas/canvas.js";
import BaseEntity from "./Game/Entities/BaseEntity.js";
import EntityCollection from "./EntityCollection.js";

export default class EntityFactory {
    /**
     * @type {Canvas}
     * @private
     */
    _canvas;

    /**
     * @type {EntityCollection}
     * @private
     */
    _entityCollection;

    /**
     * 
     * @param {Canvas} canvas
     * @param {EntityCollection} entityCollection
     */
    constructor(canvas, entityCollection) {
        this._canvas = canvas;
        this._entityCollection = entityCollection;
    }

    /**
     * 
     * @param {number} entityType - entityType should be one from EntityTypes
     * @param {number} x - Entity pivot point x percent
     * @param {number} y - Entity pivot point y percent
     * @param {number} scaleX - Entity x scale
     * @param {number} scaleY - Entity y scale, if undefined use x scale here
     */
    createEntity(entityType, x, y, scaleX, scaleY = undefined) {
        
    }
}