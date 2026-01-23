import { ImageResource } from "../Resources/ImageResource.js";
import { BaseGameModel } from "./Base/BaseGameModel.js";
import {Rect} from "../DataModel/Rect";

export class Tower extends BaseGameModel {

    /**
     * @constructor
     * @param leftPercent {number}
     * @param rightPercent {number}
     * @param topPercent {number}
     * @param bottomPercent {number}
     * @param canvas {Canvas}
     */
    constructor(leftPercent, rightPercent,
                topPercent, bottomPercent, canvas) {
        const rect = new Rect(leftPercent, rightPercent, topPercent, bottomPercent)
        const transform = canvas.GetTransform(rect.left, rect.top, 0);
        
        super(transform, rect, canvas);
        
        super.resourcesCollection.AddResource(/*TODO: not implemented, this and ImageResource  
                                                      should be refactored*/
            new ImageResource(leftPercent, rightPercent, topPercent, bottomPercent, canvas)//ERROR: not implemented
        )
    }
}