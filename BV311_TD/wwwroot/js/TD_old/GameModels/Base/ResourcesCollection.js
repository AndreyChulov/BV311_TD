import { AbstractResource } from "../../Game/Base/AbstractResource.js";
import { GraphicEngineResource } from "../../Game/GraphicEngine/GraphicEngineResource.js";
import { MoveEngineResource } from "../../Game/MoveEngine/MoveEngineResource.js";

export class ResourcesCollection {
    /**
     * @type AbstractResource[]
     * @private
     */
    __resources = [];
    /**
     * @type GraphicEngineResource[]
     * @private
     */
    __graphicEngineResources = [];
    /**
     * @type MoveEngineResource[]
     * @private
     */
    __moveEngineResources = [];

    /**
     *
     * @returns {AbstractResource[]}
     * @public
     */
    get resources() {
        return this.__resources;
    }

    /**
     *
     * @returns {GraphicEngineResource[]}
     * @public
     */
    get graphicEngineResources() {
        return this.__graphicEngineResources;
    }

    /**
     * @public
     * @returns {MoveEngineResource[]}
     */
    get moveEngineResources() {
        return this.__moveEngineResources;
    }

    constructor() {

    }

    /**
     * 
     * @returns {ResourcesCollection}
     * @constructor
     * @static
     */
    static Create(){
        return new ResourcesCollection();
    }
}