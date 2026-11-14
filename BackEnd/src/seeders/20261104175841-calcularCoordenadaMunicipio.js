'use strict';

const db = require("../models/index");


module.exports = {
  async up(queryInterface, Sequelize) {

    try {


      const bairros = await db.bairro.findAll({
        attributes: [
          "municipio_id",
          "latitude",
          "longitude"
        ]
      });


      const municipios = {};

      for (const bairro of bairros) {

        const id = bairro.municipio_id;

        if (!municipios[id]) {

          municipios[id] = {
            somaLatitude: 0,
            somaLongitude: 0,
            totalBairros: 0
          }
        }

        municipios[id].somaLatitude += Number(bairro.latitude)
        municipios[id].somaLongitude += Number(bairro.longitude)
        municipios[id].totalBairros++;

      }



      for (const id in municipios) {
        const municipio = municipios[id];

        const latitudeMedia =
          municipio.somaLatitude / municipio.totalBairros;

        const longitudeMedia =
          municipio.somaLongitude / municipio.totalBairros;

        await queryInterface.bulkUpdate("municipio",
          {
            latitude: latitudeMedia,
            longitude: longitudeMedia
          },


          { id: id }

        )
      }


      console.log("Coordernadas filtradas com sucesso!")





    } catch (error) {
      console.error("Erro ao calcular coordernadas ", error);

    }




  },

  async down(queryInterface, Sequelize) {

  }
};
