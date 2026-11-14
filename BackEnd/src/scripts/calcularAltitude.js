const path = require("path");
const GeoTIFF = require("geotiff");

let imagemPromise;

async function carregarImagem() {
    if (!imagemPromise) {
        const caminho = path.join(__dirname, "../data", "mapaAltitude.tif");

        const tiff = await GeoTIFF.fromFile(caminho);
        imagemPromise = tiff.getImage();
    }

    return imagemPromise;
}

async function obterAltitude(lat, lng) {
    const imagem = await carregarImagem();

    const [origemLng, origemLat] = imagem.getOrigin();
    const [resolucaoLng, resolucaoLat] = imagem.getResolution();

    const x = Math.floor((lng - origemLng) / resolucaoLng);
    const y = Math.floor((lat - origemLat) / resolucaoLat);

    if (
        x < 0 ||
        y < 0 ||
        x >= imagem.getWidth() ||
        y >= imagem.getHeight()
    ) {
        throw new Error("Bairro fora da área do terreno.");
    }

    const valores = await imagem.readRasters({
        window: [x, y, x + 1, y + 1]
    });


    return valores[0][0];
}

module.exports = { obterAltitude };