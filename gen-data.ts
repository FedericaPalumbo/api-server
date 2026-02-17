import { faker } from '@faker-js/faker/locale/it';
import { writeFileSync } from 'node:fs';

function generateRandomProduct(){
    return{
        id: faker.database.mongodbObjectId(),
        name: faker.commerce.product(),
        description: faker.commerce.productDescription(),  //faker.commerce.+//controlla nel file cosa aggiungere per ogni sezione
        netPrice: parseFloat(faker.commerce.price()),  //faker.commerce.price(): di default ritorna una stringa. Se voglio un un numero: parseFloat(faker.commerce.price())  //Se voglio un simbolo: nella parentesi di .price() si aggiunge il simbolo (esempio: ...price(€))
        weight: faker.number.int({min:50, max:2000 }),
        discount: faker.number.float({min:0, max:1, fractionDigits: 2})
    }

}

function generateProducts(numOfProducts: number){
    const data = Array.from({length:numOfProducts}, () => generateRandomProduct());
    writeFileSync ('./products.json',JSON.stringify(data), { encoding: 'utf-8'});
}

generateProducts(200)
