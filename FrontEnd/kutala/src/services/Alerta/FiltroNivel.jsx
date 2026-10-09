import axios from "axios";
const API = import.meta.env.VITE_API_URL;

export default async function filtroNivelAlerta(dias) {
    return axios.get(`${API}/filtro-nivel-alerta?dias=${dias}`)
}