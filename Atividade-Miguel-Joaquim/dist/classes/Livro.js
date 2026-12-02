"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Item_1 = require("./Item");
class Livro extends Item_1.Item {
    constructor(codigo, titulo, disponivel = true) {
        super(disponivel, codigo, titulo);
    }
    prazoEmprestimoDias() {
        return 14;
    }
}
exports.default = Livro;
