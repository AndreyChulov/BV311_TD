import td from "./td.js";
//import TD from './js/TD/td.js';

td.setCanvas("gameField")
td.entityFactory.createEntity(td.entityTypes.Tower, 50, 50, 1);
td.entityFactory.createEntity(td.entityTypes.FpsMeter, 80, 90, 1);
td.entityFactory.createEntity(td.entityTypes.Enemy, 10, 10, 1);

td.Start();


function document_onUnload(e){
    alert("Page closed");
    console.log("asdasd");
}

document.addEventListener("unload", document_onUnload);
document.onunload = document_onUnload;
