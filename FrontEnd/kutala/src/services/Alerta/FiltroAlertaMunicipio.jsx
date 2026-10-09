import axios from "axios"
const API = import.meta.env.VITE_API_URL;


export default async function FiltroMunicipio(dias) {
    return axios.get(`${API}/alerta-municipio-graph?dias=${dias}`)
}