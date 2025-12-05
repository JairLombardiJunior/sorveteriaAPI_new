const { Router } = require('express');

const { getClientes,  postClientes, putClientes, addCliente, updateCliente, deleteCliente, getClientePorCodigo } = require('../controllers/clienteController');

const rotasClientes = new Router();

rotasClientes.route('/cliente')
   .get(getClientes)
   
   .post(addCliente)
   //.post(postClientes)

rotasClientes.route('/cliente/:codigo')
   .get(getClientePorCodigo)
   .put(updateCliente)
   //.put(putClientes)
   .delete(deleteCliente)

module.exports = { rotasClientes };