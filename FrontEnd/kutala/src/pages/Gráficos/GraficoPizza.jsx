import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer, Legend } from 'recharts';
import filtroGraph from '../../services/Graficos/FiltroPizza';
import { useState, useEffect } from 'react';
import { ClipLoader } from 'react-spinners';


function GraficoPizza({day}) {
  const [nivel, setNivel] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getNivel() {
      try {
        setLoading(true)
        const resposta = await filtroGraph(day);
        setNivel(resposta.data);

      } catch (error) {
        console.log("Erro ao ir buscar níveis dos alertas ", error);
      } finally {
        setLoading(false);
      }
    }
    getNivel()
  }, [day])

  const cores = {
    ALTO: 'red',  
    MÉDIO: 'yellow', 
    BAIXO: '#52C41A'  // Verde
  };





  return (
    <>

      {loading ? (
        <div className="w-full h-30 flex items-center justify-center">
          <ClipLoader size={40} color="#041736" />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie fill='black' label data={nivel} dataKey="total_de_alertas" nameKey="nivel_alerta" cx="50%" cy="50%" outerRadius={90}>

              {nivel.map((value, index) => (
                <Cell key={index} fill={cores[value.nivel_alerta]} />))
              }

            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}

    </>
  );
}

export default GraficoPizza
