import { MoveEngine } from "./MoveEngine.js";

export class MoveEngineTimer {

    /**
     * 
     * @type {number}
     * @private
     */
    _timer = null;
    /**
     * 
     * @type {function(_this:MoveEngine, timeSpan:number)}
     * @private
     */
    _function = null;
    /**
     * 
     * @type {number}
     * @private
     */
    _timeout = null;
    /**
     * Переменная _this для вызава переданной в Init функции
     * @type {MoveEngine}
     * @private
     */
    _context = null;
    /**
     * Дата/время предыдущего вызова callback таймера
     * @private
     * @type {number}
     */
    _previousTimeoutCallDate;
    
    //setTimeout -> запускает определенную функцию, через определенный промежуток времени один раз
    //setInterval -> запускает определенную функцию, через определенный промежуток времени циклично

    /**
     * 
     * @param func {function(_this: MoveEngine, timeSpan:number)}
     * @param timeout {number}
     * @param _this {MoveEngine}
     * @method
     */
    Init(func, timeout, _this){
        this._function = func;
        this._timeout = timeout;
        this._context = _this;
    }
    
    Start(){
        
        if (this._timer !== null) {
            this.Stop();
        }
        
        console.log("Таймер запущен");
        
        this._previousTimeoutCallDate = Date.now();
        this._timer = setInterval(this.__OnTimeout, this._timeout, this);
    }
    
    Stop(){
        clearInterval(this._timer);

        console.log("Таймер остановлен");

        this._timer = null;
    }

    /**
     * 
     * @param _this {MoveEngineTimer}
     * @private
     */
    __OnTimeout(_this){
        _this._function(_this._context, Date.now() - this._previousTimeoutCallDate);
        
        _this._previousTimeoutCallDate = Date.now();
    }
}