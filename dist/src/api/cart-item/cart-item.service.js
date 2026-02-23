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
exports.CartItemService = void 0;
const product_service_1 = __importDefault(require("../product/product.service"));
const cart = [];
class CartItemService {
    find() {
        return __awaiter(this, void 0, void 0, function* () {
            return this.populateCartItem(cart);
        });
    }
    _getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const item = cart.find(element => element.id === id);
            return item !== null && item !== void 0 ? item : null;
        });
    }
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const item = yield this._getById(id);
            return !!item ? this.populateCartItem(item) : null;
        });
    }
    addOrUpdate(item) {
        return __awaiter(this, void 0, void 0, function* () {
            const inCart = yield this.getByProduct(item.product);
            if (!inCart) {
                return this.add(item);
            }
            else {
                const res = yield this.update(inCart.id, { quantity: inCart.quantity + item.quantity });
                return res;
            }
        });
    }
    add(item) {
        return __awaiter(this, void 0, void 0, function* () {
            const id = cart.length.toString();
            const newItem = Object.assign({ id }, item);
            cart.push(newItem);
            return this.populateCartItem(newItem);
        });
    }
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const item = yield this._getById(id);
            if (!item) {
                return null;
            }
            Object.assign(item, data);
            return this.populateCartItem(item);
        });
    }
    remove(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const item = yield this.getById(id);
            if (!item) {
                return null;
            }
            const index = cart.indexOf(item);
            cart.splice(index, 1);
            return item;
        });
    }
    getByProduct(productId) {
        return __awaiter(this, void 0, void 0, function* () {
            const exists = cart.find(item => item.product === productId);
            return !!exists ? this.populateCartItem(exists) : null;
        });
    }
    populateCartItem(item) {
        return __awaiter(this, void 0, void 0, function* () {
            if (Array.isArray(item)) {
                const promises = item.map(i => this.populateCartItem(i));
                return Promise.all(promises);
            }
            if (typeof item.product === 'object') {
                return item;
            }
            const id = item.product;
            const product = yield product_service_1.default.getById(id);
            return Object.assign(Object.assign({}, item), { product: product });
        });
    }
}
exports.CartItemService = CartItemService;
exports.default = new CartItemService();
