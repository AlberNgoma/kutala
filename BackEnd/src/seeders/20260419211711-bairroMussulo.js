'use strict';

const bairros = require("../data/novosBairrosMussulo.json");



module.exports = {

  async up(queryInterface, sequelize) {

    for (const bairro of bairros) {

      try {

      

        const dados = [{
          nome: bairro.nome,
          latitude: bairro.latitude,
          longitude: bairro.longitude,
          poligono: JSON.stringify(bairro.poligono),
          municipio_id: 16,
          createdAt: new Date(),
          updatedAt: new Date()
        }]

        await queryInterface.bulkInsert("bairro", dados)

      } catch (error) {
        throw new Error("Erro ao inserir bairros do Mussulo : ", error)

      }



    }

    console.log("Bairros do Mussulo inseridos com sucesso!")
  },

  async down(queryInterface, sequelize) {
    await queryInterface.bulkDelete("bairro", null, {})
  }
}