'use strict';

const bairros = require("../data/novosBairrosCacuaco.json");



module.exports = {

  async up(queryInterface, sequelize) {

    for (const bairro of bairros) {

      try {


        const dados = [{
          nome: bairro.nome,
          latitude: bairro.latitude,
          longitude: bairro.longitude,
          poligono: JSON.stringify(bairro.poligono),
          municipio_id: 9,
          createdAt: new Date(),
          updatedAt: new Date()
        }]

        await queryInterface.bulkInsert("bairro", dados)

      } catch (error) {
        console.log("Erro ao inserir bairros do Cacuaco : ", error)

      }



    }

    console.log("Bairros do Cacuaco inseridos com sucesso!")
  },

  async down(queryInterface, sequelize) {
    await queryInterface.bulkDelete("bairro", null, {})
  }
}