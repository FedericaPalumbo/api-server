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
exports.ProductService = void 0;
const products_json_1 = __importDefault(require("../../../products.json"));
const products = products_json_1.default;
class ProductService {
    find(filters) {
        return __awaiter(this, void 0, void 0, function* () {
            let results = products;
            let { name, minPrice, maxPrice } = filters;
            results = results.filter(item => {
                if (name !== undefined) {
                    const searchName = name.toLocaleLowerCase();
                    const itemName = item.name.toLocaleLowerCase();
                    const itemDescription = item.description.toLocaleLowerCase();
                    const match = itemName.includes(searchName) || itemDescription.includes(searchName);
                    if (!match) {
                        return false;
                    }
                }
                if (minPrice !== undefined) {
                    const match = item.netPrice >= parseFloat(minPrice);
                    if (!match) {
                        return false;
                    }
                }
                if (maxPrice !== undefined) {
                    const match = item.netPrice <= parseFloat(maxPrice);
                    if (!match) {
                        return false;
                    }
                }
                return true;
            });
            return results;
        });
    }
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const item = products.find(item => item.id === id);
            return item !== null && item !== void 0 ? item : null;
        });
    }
}
exports.ProductService = ProductService;
exports.default = new ProductService();
