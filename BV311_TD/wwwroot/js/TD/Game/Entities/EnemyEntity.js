import BaseEntity from "./BaseEntity";
import CenterPivotPoint from "../Components/PivotPoint/CenterPivotPoint";

export default class EnemyEntity extends BaseEntity {
    constructor(x, y, width, height) {
        super();
        
        this.components.push(new CenterPivotPoint(x, y, width, height));
    }
}