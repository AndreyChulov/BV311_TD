import BaseEntity from "./BaseEntity";
import CenterPivotPoint from "../Components/PivotPoint/CenterPivotPoint";
import LeftTopPivotPoint from "../Components/PivotPoint/LeftTopPivotPoint";

export class FpsMeterEntity extends BaseEntity {
    constructor(x, y, width, height) {
        super();

        this.components.push(new LeftTopPivotPoint(x, y, width, height));
    }
}