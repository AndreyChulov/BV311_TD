export class GraphicEngineTimer {

    /**
     * 
     * @type {number}
     * @private
     */
    _timer = null;
    /**
     * 
     * @type {function()}
     * @private
     */
    _function = null;
    /**
     * 
     * @type {number}
     * @private
     */
    _timeout = null;

    
    //setTimeout -> запускает определенную функцию, через определенный промежуток времени один раз
    //setInterval -> запускает определенную функцию, через определенный промежуток времени циклично

    /**
     * 
     * @param func {function(_owner: any)}
     * @param timeout {number}
     * @constructor
     * @returns {Array}
     */
    Init(func, timeout){
        this._function = func;
        this._timeout = timeout;
    }
    
    Start(){
        
        if (this._timer !== null) {
            this.Stop();
        }
        
        console.log("Таймер запущен");
        
        this._timer = setTimeout(this._OnTimeout.bind(this), this._timeout);
    }
    
    Stop(){
        clearTimeout(this._timer);

        console.log("Таймер остановлен");

        this._timer = null;
    }

    /**
     * 
     * @private
     */
    _OnTimeout(){
        console.log(this._OnTimeout);
        this._timer = setTimeout(this._OnTimeout.bind(this), this._timeout);
    }
}