import canvasProvider from "./Canvas/canvasProvider.js";
import EntityFactory from "./EntityFactory.js";
import EntityTypes from "./EntityTypes.js";
import EntityCollection from "./EntityCollection.js";
import SystemManager from "./Game/Systems/SystemManager.js";

class TD {
    /**
     * 
     * @type {CanvasProvider}
     * @private
     */
    _canvasProvider = canvasProvider;

    /**
     * @type {EntityFactory}
     * @private
     */
    _entityFactory;

    /**
     * 
     * @type {EntityCollection}
     * @private
     */
    _entityCollection = new EntityCollection();

    /**
     * 
     * @param {string | null} canvasId
     */
    setCanvas(canvasId) {
        this._canvasProvider.initializeCanvas(canvasId);
        this._entityFactory = new EntityFactory(
            this._canvasProvider.canvas, this._entityCollection);
    }
    
    getCanvas() {
        return this._canvasProvider.canvas;
    }

    /**
     * Фабрика для создания Entity
     * @returns {EntityFactory}
     */
    get entityFactory() {
        return this._entityFactory;
    }
    
    get entityTypes() {
        return EntityTypes;
    }
    
    Start(){
        SystemManager.StartGraphicEngine();
    }
    
    Stop(){
        SystemManager.StopGraphicEngine();
    }
}

export default TD = new TD();