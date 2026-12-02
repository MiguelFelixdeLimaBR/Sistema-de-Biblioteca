"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Item_1 = require("./Item");
class Equipamento extends Item_1.Item {
    constructor(codigo, titulo, disponivel = true) {
        super(disponivel, codigo, titulo);
    }
    prazoEmprestimoDias() {
        return 1;
    }
}
exports.default = Equipamento;
