const { Router } = require('express');
const { getPedidos, addPedidos, updatePedidos, deletePedidos, getPedidoPorCodigo} = require('../controllers/pedidoController');
const rotasPedidos = new Router();

rotasPedidos.route('/pedidos')
    .get(getPedidos)
    .post(addPedidos)

rotasPedidos.route('/pedidos/:codigo')
    .get(getPedidoPorCodigo)
    .put(updatePedidos)
    .delete(deletePedidos)


module.exports = { rotasPedidos };