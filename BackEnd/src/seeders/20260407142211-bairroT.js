'use strict';

const bairros = require("../data/novosBairrosTalatona.json");
const hgt = require("node-hgt");
const path = require("path");



const tileSet = new hgt.TileSet(path.join(__dirname, '../data'));


const calcularAltitude = (lat, lng) => {
  return new Promise((resolve, reject) => {
    tileSet.getElevation([lat, lng], (err, elevation) => {
      if (err) return reject(err);
      return resolve(elevation)
    })

  })

}




const calcularVulnerabilidade = (altitude) => {
  const limite = 50;
  return altitude < limite ? "ALTA" : "BAIXA"
}

module.exports = {

  async up(queryInterface, sequelize) {

    for (const bairro of bairros) {

      try {

        const altitudeCalculada = await calcularAltitude(bairro.latitude, bairro.longitude);
        const nivelVulnerabilidade = calcularVulnerabilidade(altitudeCalculada);

        const dados = [{
          nome: bairro.nome,
          latitude: bairro.latitude,
          longitude: bairro.longitude,
          poligono: JSON.stringify(bairro.poligono),
          vulnerabilidade: nivelVulnerabilidade,
          municipio_id: 3,
          createdAt: new Date(),
          updatedAt: new Date()

        }]

        await queryInterface.bulkInsert("bairro", dados);



      } catch (error) {
        console.log("Erro ao inserir bairros do Talatona ", error);

      }

    }

    console.log("Bairros do talatona inseridos com sucesso!");

  },

  async down(queryInterface, sequelize) {
    await queryInterface.bulkDelete('bairro', null, {})
  }
}