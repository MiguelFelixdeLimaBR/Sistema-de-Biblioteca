"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Item_1 = require("./Item");
class Periodico extends Item_1.Item {
    constructor(codigo, titulo, disponivel = true) {
        super(disponivel, codigo, titulo);
    }
    prazoEmprestimoDias() {
        return 3;
    }
}
exports.default = Periodico;
