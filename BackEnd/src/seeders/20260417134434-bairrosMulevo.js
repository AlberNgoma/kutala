'use strict';

const bairros = require("../data/novosBairrosMulevo.json");





module.exports = {

  async up(queryInterface, sequelize) {

    for (const bairro of bairros) {

      try {

       

        const dados = [{
          nome: bairro.nome,
          latitude: bairro.latitude,
          longitude: bairro.longitude,
          poligono: JSON.stringify(bairro.poligono),
          municipio_id: 10,
          createdAt: new Date(),
          updatedAt: new Date()
        }]

        await queryInterface.bulkInsert("bairro", dados)

      } catch (error) {
        console.log("Erro ao inserir bairros dos Mulenvos : ", error)

      }



    }

    console.log("Bairros dos Mulenvos inseridos com sucesso!")
  },

  async down(queryInterface, sequelize) {
    await queryInterface.bulkDelete("bairro", null, {})
  }
}