import { Item } from "./Item";

export default class DVD extends Item {
    constructor(
        codigo: string,
        titulo: string,
        disponivel: boolean = true,
    ) {
        super(disponivel, codigo, titulo);
    }

    prazoEmprestimoDias(): number {
        return 7;
    }
}