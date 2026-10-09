import axios from "axios";
const API = import.meta.env.VITE_API_URL;

export default async function filtroGraph(dias) {
    return axios.get(`${API}/filtro-graph?dias=${dias}`)
}