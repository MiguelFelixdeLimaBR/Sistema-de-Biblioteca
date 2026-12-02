"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemIndisponivelException = void 0;
const BibliotecaException_1 = require("./BibliotecaException");
class ItemIndisponivelException extends BibliotecaException_1.BibliotecaException {
    constructor(codigo) {
        super(`Item com código ${codigo} está indisponível`);
        this.name = "ItemIndisponivelException";
    }
}
exports.ItemIndisponivelException = ItemIndisponivelException;
