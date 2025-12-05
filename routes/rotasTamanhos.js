const { Router } = require('express');

const { getTamanhos, postTamanho, putTamanho, addTamanho, updateTamanho, getTamanhoPorCodigo, deleteTamanho } = require('../controllers/tamanhoController');

const rotasTamanhos = new Router();

rotasTamanhos.route('/tamanho')
   .get(getTamanhos)
   .post(addTamanho)
   //.post(postTamanho)
   

rotasTamanhos.route('/tamanho/:codigo')
   .get(getTamanhoPorCodigo)
   .put(updateTamanho)
   //.put(putTamanho)
   .delete(deleteTamanho)

module.exports = { rotasTamanhos };