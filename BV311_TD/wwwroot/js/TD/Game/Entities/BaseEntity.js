import BaseComponent from "../Components/BaseComponent.js"; 

export default class BaseEntity {
    /**
     * @type BaseEntity[]
     * @private
     */
    _entities = [];

    /**
     * 
     * @type {BaseComponent[]}
     * @private
     */
    _components = [];

    /**
     * 
     * @returns {BaseEntity[]}
     */
    get entities() {
        return this._entities;
    }

    /**
     * 
     * @returns {BaseComponent[]}
     */
    get components() {
        return this._components;
    }

    /**
     * Проверяет и возвращает, есть ли в нашем Entity другие Entity
     * @returns {boolean}
     */
    get isEntitiesExist(){
       return this._entities.length > 0; 
    }

    /**
     * Проверяет и возвращает, есть ли в нашем Entity компоненты
     * @returns {boolean}
     */
    get isComponentsExist(){
        return this._components.length > 0;
    }
}