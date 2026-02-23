"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_router_1 = __importDefault(require("./product/product.router"));
const cart_items_router_1 = __importDefault(require("./cart-item/cart-items.router"));
const router = (0, express_1.Router)();
router.use('/products', product_router_1.default);
router.use('/cart-items', cart_items_router_1.default);
exports.default = router;
