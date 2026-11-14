'use strict';
const bairros = require("../data/novosBairrosKK.json")


module.exports = {

    async up(queryInterface, Sequelize) {
        for (const bairro of bairros) {

            try {


                const dados = [{
                    nome: bairro.nome,
                    latitude: bairro.latitude,
                    longitude: bairro.longitude,
                    poligono: JSON.stringify(bairro.poligono),
                    municipio_id: 2,
                    createdAt: new Date(),
                    updatedAt: new Date()
                }];


                await queryInterface.bulkInsert("bairro", dados);

            } catch (error) {
                console.log("Erro ao inserir bairros do Kilamba Kiaxi ", error)
            }
        }

        console.log("Bairros do KK inseridos com sucesso! ")


    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete('bairro', null, {});
    }
};