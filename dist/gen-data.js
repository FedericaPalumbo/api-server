"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const it_1 = require("@faker-js/faker/locale/it");
const product_model_1 = require("./src/api/product/product.model");
const mongoose_1 = __importDefault(require("mongoose"));
function generateRandomProduct() {
    return {
        id: it_1.faker.database.mongodbObjectId(),
        name: it_1.faker.commerce.product(),
        description: it_1.faker.commerce.productDescription(), //faker.commerce.+//controlla nel file cosa aggiungere per ogni sezione
        netPrice: parseFloat(it_1.faker.commerce.price()), //faker.commerce.price(): di default ritorna una stringa. Se voglio un un numero: parseFloat(faker.commerce.price())  //Se voglio un simbolo: nella parentesi di .price() si aggiunge il simbolo (esempio: ...price(€))
        weight: it_1.faker.number.int({ min: 50, max: 2000 }),
        discount: it_1.faker.number.float({ min: 0, max: 1, fractionDigits: 2 })
    };
}
function generateProducts(numOfProducts) {
    return __awaiter(this, void 0, void 0, function* () {
        const data = Array.from({ length: numOfProducts }, () => generateRandomProduct());
        return product_model_1.ProductModel.create(data);
        //writeFileSync ('./products.json',JSON.stringify(data), { encoding: 'utf-8'});
    });
}
const numOfProducts = 200;
mongoose_1.default.connect('mongodb://localhost:27017/its-cart')
    .then(() => {
    return generateProducts(numOfProducts);
})
    .then(() => {
    console.log(`inserted ${numOfProducts} products`);
})
    .catch(err => {
    console.error("Errore");
});
