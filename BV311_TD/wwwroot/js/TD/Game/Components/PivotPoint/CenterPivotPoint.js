import BasePivotPoint from "./BasePivotPoint";
import Point from "../../../DataModel/Point";

export default class CenterPivotPoint extends BasePivotPoint {
    constructor(x, y, width, height) {
        super(x, y, width, height);
    }

    createPivotPoint(x, y, width, height) {
        this._pivotPoint = new Point(x + width / 2, y + height / 2);
    }
}