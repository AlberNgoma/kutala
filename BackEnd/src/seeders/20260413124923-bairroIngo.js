'use strict';

const bairros = require("../data/novosBairros-ingo.json");

module.exports = {

  async up(queryInterface, sequelize) {

    for (const bairro of bairros) {

      try {

      
        const dados = [{
          nome: bairro.nome,
          latitude: bairro.latitude,
          longitude: bairro.longitude,
          poligono: JSON.stringify(bairro.poligono),
          municipio_id: 6,
          createdAt: new Date(),
          updatedAt: new Date()
        }]

        await queryInterface.bulkInsert("bairro", dados)

      } catch (error) {
        console.log("Erro ao inserir bairros da Ingombota : ", error)

      }



    }

    console.log("Bairros da Ingombota inseridos com sucesso!")
  },

  async down(queryInterface, sequelize) {
    await queryInterface.bulkDelete("bairro", null, {})
  }
}