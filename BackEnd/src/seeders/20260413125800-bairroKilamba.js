'use strict';

const bairros = require("../data/novosBairros-kilamba.json");



module.exports = {

  async up(queryInterface, sequelize) {

    for (const bairro of bairros) {

      try {

       
        const dados = [{
          nome: bairro.nome,
          latitude: bairro.latitude,
          longitude: bairro.longitude,
          poligono: JSON.stringify(bairro.poligono),
          municipio_id: 7,
          createdAt: new Date(),
          updatedAt: new Date()
        }]

        await queryInterface.bulkInsert("bairro", dados)

      } catch (error) {
        console.log("Erro ao inserir bairros do Kilamba : ", error)

      }



    }

    console.log("Bairros do Kilamba inseridos com sucesso!")
  },

  async down(queryInterface, sequelize) {
    await queryInterface.bulkDelete("bairro", null, {})
  }
}