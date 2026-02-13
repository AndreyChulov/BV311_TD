import Rect from "../../../DataModel/Rect";
import Point from "../../../DataModel/Point";
import BaseComponent from "../BaseComponent";

export default class BasePivotPoint extends BaseComponent {

    /**
     * @protected
     * @type {Rect}
     */
    _rect

    /**
     * 
     * @protected
     * @type {Point}
     */
    _pivotPoint;
    
    constructor(x, y, width, height) {
        super();
        this._rect = new Rect(x, x + width, y, y + height);
    }
    
    createPivotPoint(x, y, width, height) {
        throw new Error(`BasePivotPoint can't use own createPivotPoint function, it should be overriden`);
    }
}