import { faker } from '@faker-js/faker/locale/it';  ///locale/it -> per la funzione tradotta 
import { writeFileSync } from 'node:fs';
import { ProductModel } from './src/api/product/product.model';
import mongoose from 'mongoose';

/* PRIMA DI DATABASE:
function generateRandomProduct() {
    return {
        id: faker.database.mongodbObjectId(),    //chiedere un ID random dal database mondo (database che andremo ad utilizzare)
        name: faker.commerce.product(),
        description: faker.commerce.productDescription(),
        netPrice: parseFloat(faker.commerce.price()),   //faker.commerce.price() -> torna una stringa di default 
        weight: faker.number.int({ min: 50, max: 2000 }),
        discount: faker.number.float({ min: 0, max: 1, fractionDigits: 2 })    //fractionDigits: 2 -> 2 cifre decimali
    }
}

function generateProduct(numOfProducts: number) {
    const data= Array.from( { length: numOfProducts}, () => generateRandomProduct());
    writeFileSync('./products.json', JSON.stringify(data), { encoding: 'utf-8'});
}

generateProduct(200);
const product = generateRandomProduct();
console.log(product);
*/
/* aggiungere "gen-data": "tsx gen-data.ts" sullo scripts di del file package.json*/


//con Database: 
function generateRandomProduct() {
    return {
        name: faker.commerce.product(),
        description: faker.commerce.productDescription(),
        netPrice: parseFloat(faker.commerce.price()),   //faker.commerce.price() -> torna una stringa di default 
        weight: faker.number.int({ min: 50, max: 2000 }),
        discount: faker.number.float({ min: 0, max: 1, fractionDigits: 2 })    //fractionDigits: 2 -> 2 cifre decimali
    }
}

async function generateProduct(numOfProducts: number) {
    const data= Array.from( { length: numOfProducts}, () => generateRandomProduct());
    //writeFileSync('./products.json', JSON.stringify(data), { encoding: 'utf-8'});
    return ProductModel.create(data);
}

const numOfProducts = 200;
mongoose.connect('mongodb://localhost:27017/its-cart')
    .then(()=>{  //elimina tutto il contenuto del database
        return ProductModel.deleteMany({});
    })
    .then(() => {  //per cariacre i prodotti nel database
        return generateProduct(numOfProducts);
    })
    .then(() => {
        console.log(`inserted ${numOfProducts} products`);
        process.exit();
    })
    .catch(err =>{
        console.error(err);
    })

const product = generateRandomProduct();
console.log(product);