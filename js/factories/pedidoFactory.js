
import Pedido from "../models/pedido.js";

export default class PedidoFactory {
    static criar() {
        return new Pedido();
    }
}
