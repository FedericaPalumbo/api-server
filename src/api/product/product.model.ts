import { model, Schema } from "mongoose";
import { Product } from "./product.entity";

const productSchema= new Schema<Product>({ 
    //non metto ID perchè mongoose la genera in automatico come _id
    //nel caso in cui dovessi inserire un id in particolare (esempio codice
    // fiscale di una persona: potrei ipoteticamente disabilitare
    // la generazione id automatica di mongoose ma non è funzionale.
    // Mi conviene salvarlo come campo apparte e avere sia l'id di mongoose
    // sia il mio codice fiscale (che dopo potrei segnare come indice e
    // chiave primaria e quindi utilizzare effettivamente codice fiscale
    // come chiave ))

    name: String,  //oppure per espandere la definizione name: {type: String, default: 'asd', ....}
    description: String,
    netPrice: Number,
    weight: Number,
    discount: Number
});

//VVV Pezzo che puoi Copiare e incollare in tutte le Schemas
productSchema.set('toJSON', {   //per dire che voglio vedere nell'API le
                                // proprietà virtuali (ad esempio l'id e
                                // non _id devo agiungere questo pezzo:)
    virtuals:true,
    transform: (_, ret:any)=>{  //funzione di trasformazione che viene eseguita prima che l'oggetto venga effettivamente trasformato
        delete ret._id;
        delete ret.__v;
        return ret;  //in api vengono tolte in questo caso _id e _v e appaiono le virtuals: ma non MODIFICA IL DATABASE
    }
}) 
export const ProductModel= model<Product>('Product', productSchema);