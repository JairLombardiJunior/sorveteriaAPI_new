const { Router } = require('express');
const { login } = require("../controllers/usuarioController");

const { rotasTamanhos } = require('./rotasTamanhos');
const { rotasSorvetes } = require('./rotasSorvetes');
const { rotasClientes } = require('./rotasClientes');
const { rotasUsuarios } = require('./rotasUsuarios');
const { rotasPedidos } = require('./rotasPedidos');

const rotas = new Router();
rotas.route("/login").post(login);

rotas.use(rotasTamanhos);
rotas.use(rotasSorvetes);
rotas.use(rotasClientes);
rotas.use(rotasPedidos);
rotas.use(rotasUsuarios);

module.exports = rotas;