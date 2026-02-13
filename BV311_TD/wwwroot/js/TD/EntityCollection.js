import BaseEntity from "./Game/Entities/BaseEntity.js";

export default class EntityCollection {
    /**
     * 
     * @type {BaseEntity[]}
     * @private
     */
    _entities = [];
    
    get entities() {
        return this._entities;
    }
}