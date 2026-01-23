import {MoveEngineTimer} from "./MoveEngineTimer.js";
import {MoveEngineResource} from "./MoveEngineResource.js";
import {Canvas} from "../../Canvas.js";

export class MoveEngine {
    /**
     * 
     * @type {MoveEngineTimer}
     * @private
     */
    _timer = new MoveEngineTimer()
    /**
     * 
     * @type {Array<MoveEngineResource>}
     * @private
     */
    _loadedResources = undefined
    /**
     * @type {Canvas}
     * @private
     */
    _canvas;

    /**
     * 
     * @param canvas {Canvas}
     */
    constructor(canvas) {
        this._canvas = canvas;
    }
    
    Init(){
        this._timer.Init(this.__redraw, 200, this);
    }
    
    get isResourcesLoaded(){
        return this._loadedResources !== undefined;
    }

    /**
     * 
     * @param _this {MoveEngine}
     * @private
     */
    __redraw(_this){
        //console.log("Timer works Yoo");

        if (_this.isResourcesLoaded){
            for (
                /**
                 * @type {GraphicEngineResource}
                 * @name loadedResource
                 */
                let loadedResource of _this._loadedResources) {
                loadedResource.Draw()
            }
        }        
    }

    /**
     * 
     * @param resources Array<IGraphicEngineResource>
     * @function
     */
    LoadResources(resources){
        if (this.isResourcesLoaded) {
            throw new Error("Resources is already loaded");
        }
        
        this._loadedResources = resources;
    }
    
    UnloadResources(){
        this._loadedResources = undefined;
    }
    
    Start(){
        this._timer.Start()
    }
    
    Stop(){
        this._timer.Stop();
    }
}