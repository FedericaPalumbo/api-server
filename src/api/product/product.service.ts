import { Product } from "./product.entity";
import { QueryProductDto } from "./product.dto";
import { ProductModel } from "./product.model";
import { QueryFilter } from "mongoose";

export class ProductService {

  async find(filters: QueryProductDto): Promise<Product[]> {
    const { name, minPrice, maxPrice } = filters;

    const query: QueryFilter<Product> = {};

    // Filtro per nome (ricerca parziale su name e description)
    if (name) {
      query.$or = [
        { name: { $regex: name, $options: "i" } },
        { description: { $regex: name, $options: "i" } }
      ];
    }

    // Filtro per prezzo minimo e massimo
    if (minPrice || maxPrice) {
      query.netPrice = {};

      if (minPrice !== undefined) {
        query.netPrice.$gte = parseFloat(minPrice);
      }

      if (maxPrice !== undefined) {
        query.netPrice.$lte = parseFloat(maxPrice);
      }
    }

    const results = await ProductModel.find(query);

    
    // results = results.filter(item => {
    //     if (name !== undefined) {
    //         const searchName =  name.toLocaleLowerCase();
    //         const itemName = item.name.toLocaleLowerCase();
    //         const itemDescription = item.description.toLocaleLowerCase();
    //         const match = itemName.includes(searchName) || itemDescription.includes(searchName);
    //         if (!match) {
    //             return false;
    //         }
    //     }

    //     if (minPrice !== undefined) {
    //         const match = item.netPrice >= parseFloat(minPrice);
    //         if (!match) {
    //             return false;
    //         }
    //     }

    //     if (maxPrice !== undefined) {
    //         const match = item.netPrice <= parseFloat(maxPrice);
    //         if (!match) {
    //             return false;
    //         }
    //     }

    //     return true;
    // });

    return results;
  }

  async getById(id: string): Promise<Product | null> {
    const item = await ProductModel.findById(id);
    return item;
  }

}

export default new ProductService();   //il codice tra /**/ svolgeva le
                                       // operazioni su un array che simulava
                                       // un database. Adesso ho connesso il
                                       // codice a un database e ho riscritto 
                                       //tutta la struttura.