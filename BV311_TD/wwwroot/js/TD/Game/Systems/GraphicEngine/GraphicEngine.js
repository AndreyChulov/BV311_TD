import {GraphicEngineTimer} from './GraphicEngineTimer.js';

export class GraphicEngine {
    /**
     * 
     * @type {GraphicEngineTimer}
     * @private
     */
    _timer = new GraphicEngineTimer()

    /**
     * 
     * @param canvas {Canvas}
     */
    constructor(canvas) {
        this._canvas = canvas;
    }
    
    Init(){
        this._timer.Init(this._redraw.bind(this), 10);
    }
    
    _redraw(){
        
    }
    
    Start(){
        this._timer.Start()
    }
    
    Stop(){
        this._timer.Stop();
    }
}