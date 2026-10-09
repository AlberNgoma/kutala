import axios from "axios";
const API = import.meta.env.VITE_API_URL;

export default async function FiltroAlert(dias) {
    return axios.get(`${API}/filtro-alerta?dias=${dias}`)
}