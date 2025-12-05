const { Router } = require('express');

const { getSorvetes, postSorvetes, putSorvetes, addSorvete, updateSorvete, deleteSorvete, getSorvetePorCodigo } = require('../controllers/sorveteController');

const rotasSorvetes = new Router();

rotasSorvetes.route('/sorvete')
   .get(getSorvetes)
   .post(addSorvete)

rotasSorvetes.route('/sorvete/:codigo')
   .get(getSorvetePorCodigo)
   .delete(deleteSorvete)
   .put(updateSorvete)

module.exports = { rotasSorvetes };