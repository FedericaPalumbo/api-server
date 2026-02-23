"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductModel = void 0;
const mongoose_1 = require("mongoose");
const productSchema = new mongoose_1.Schema({
    //non metto ID perchè mongoose la genera in automatico come _id
    //nel caso in cui dovessi inserire un id in particolare (esempio codice
    // fiscale di una persona: potrei ipoteticamente disabilitare
    // la generazione id automatica di mongoose ma non è funzionale.
    // Mi conviene salvarlo come campo apparte e avere sia l'id di mongoose
    // sia il mio codice fiscale (che dopo potrei segnare come indice e
    // chiave primaria e quindi utilizzare effettivamente codice fiscale
    // come chiave ))
    name: String, //oppure per espandere la definizione name: {type: String, default: 'asd', ....}
    description: String,
    netPrice: Number,
    weight: Number,
    discount: Number
});
exports.ProductModel = (0, mongoose_1.model)('Product', productSchema);
