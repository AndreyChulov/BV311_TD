import BasePivotPoint from "./BasePivotPoint";
import Point from "../../../DataModel/Point";

export default class LeftTopPivotPoint extends BasePivotPoint {
    constructor(x, y, width, height) {
        super(x, y, width, height);
    }

    createPivotPoint(x, y, width, height) {
        this._pivotPoint = new Point(x, y);
    }
}