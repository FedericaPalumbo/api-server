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
exports.detail = exports.list = void 0;
const product_service_1 = __importDefault(require("./product.service"));
const list = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    console.log(req.query);
    const results = yield product_service_1.default.find(req.query);
    res.json(results);
});
exports.list = list;
const detail = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.params.id;
    const item = yield product_service_1.default.getById(id);
    if (!item) {
        res.status(404);
        res.send();
        return;
    }
    res.json(item);
});
exports.detail = detail;
