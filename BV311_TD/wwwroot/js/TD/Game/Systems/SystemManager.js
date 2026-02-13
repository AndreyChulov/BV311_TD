import {GraphicEngine} from "./GraphicEngine/GraphicEngine.js";

class SystemManager {
    /**
     * 
     * @type {GraphicEngine}
     * @private
     */
    _graphicEngine = new GraphicEngine();

    /**
     * Запуск графического движка
     * @constructor
     */
    StartGraphicEngine(){
        this._graphicEngine.Init();
        this._graphicEngine.Start();
    }

    /**
     * Остановка графического движка
     * @constructor
     */
    StopGraphicEngine(){
        this._graphicEngine.Stop()
    }
}

export default SystemManager = new SystemManager()