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
exports.remove = exports.updateQuantity = exports.add = exports.detail = exports.list = void 0;
const cart_item_service_1 = __importDefault(require("./cart-item.service"));
const product_service_1 = __importDefault(require("../product/product.service"));
const list = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    let results = yield cart_item_service_1.default.find();
    res.json(results);
});
exports.list = list;
const detail = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const item = yield cart_item_service_1.default.getById(id);
    if (!item) {
        res.status(404);
        res.send();
        return;
    }
    res.json(item);
});
exports.detail = detail;
const add = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { quantity, productId } = req.body;
    const exists = yield product_service_1.default.getById(productId);
    if (!exists) {
        res.sendStatus(404);
        return;
    }
    const toAdd = {
        quantity,
        product: productId
    };
    const result = yield cart_item_service_1.default.addOrUpdate(toAdd);
    res.json(result);
});
exports.add = add;
const updateQuantity = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const newQuantity = req.body.quantity;
    const updated = yield cart_item_service_1.default.update(id, { quantity: newQuantity });
    if (!updated) {
        res.status(404);
        res.send();
        return;
    }
    res.json(updated);
});
exports.updateQuantity = updateQuantity;
const remove = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const removed = yield cart_item_service_1.default.remove(id);
    if (!removed) {
        res.status(404);
        res.send();
        return;
    }
    res.send();
});
exports.remove = remove;
