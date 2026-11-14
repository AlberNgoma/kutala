'use strict';

const db = require("../models/index");
const { obterAltitude } = require("../scripts/calcularAltitude");


module.exports = {
  async up(queryInterface, Sequelize) {


    const calVul = (altitude) => {
      const limite = 5
      return altitude < limite ? "ALTA" : "BAIXA"
    }

    try {

      const bairros = await db.bairro.findAll();

      for (const bairro of bairros) {

        const altitude = await obterAltitude(bairro.latitude, bairro.longitude);

        const vulnerabilidade = calVul(altitude);

        await queryInterface.bulkUpdate("bairro", 
          {
            vulnerabilidade: vulnerabilidade
          },


          { id: bairro.id }
        )
      }

      console.log("ALTIUTDES INSERIDAS COM SUCESSO!")



    } catch (error) {
      console.log("Erro ao obter altitude ", error)
    }

  },

  async down(queryInterface, Sequelize) {

  }
};
