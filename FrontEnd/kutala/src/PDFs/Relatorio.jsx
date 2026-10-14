import { View, Text, Font } from "@react-pdf/renderer";
import TemplatePDF from "../components/PDF.JSX";
import { createTw } from "@react-pdf/tailwind";
import OutfitRegular from "../Fonts/Outfit/Outfit-Regular.ttf"
import OutfitSemiBold from "../Fonts/Outfit/Outfit-SemiBold.ttf"
import PoppinsRegular from "../Fonts/Poppins/Poppins-Regular.ttf"
import PoppinsSemiBold from "../Fonts/Poppins/Poppins-SemiBold.ttf";


Font.register({
  family: "Outfit",
  fonts: [
    { src: OutfitRegular },
    { src: OutfitSemiBold }
  ]
});

Font.register({
  family: "Poppins",
  fonts: [
    { src: PoppinsRegular },
    { src: PoppinsSemiBold }
  ]
});


const tw = createTw({

  colors: {
    primary: "#1f304d"
  },

  fontFamily: {
    outfit: ["Outfit"],
    poppins: ["Poppins"]
  }
})




export default function relatorioPDF({ totalAlert, totalUser, totalBairro, totalRisco, alertas = [], dataAlertas = [] }) {
  return (

    <TemplatePDF titleHeader="RELATÓRIO GERAL" titleBody="DADOS GERAIS">



      <View>


        <View style={tw(" w-full h-40 flex-row items-center justify-center gap-4 px-2 ")}>

          <View style={tw("w-1/4 h-30 py-5 text-sm bg-primary rounded-md text-white flex-col items-start px-5 gap-2 justify-center font-outfit")}>

            <Text>Cidadãos</Text>
            <Text style={tw("font-bold")}> {totalUser} </Text>

          </View>

          <View style={tw("w-1/4 h-30 py-5 text-sm bg-primary rounded-md text-white flex-col items-start px-5 gap-2 justify-center font-outfit")}>

            <Text>Bairros</Text>
            <Text style={tw("font-bold")}> {totalBairro} </Text>

          </View>

          <View style={tw("w-1/4 h-30 py-5 text-sm bg-primary rounded-md text-white flex-col items-start px-5 gap-2 justify-center font-outfit")}>

            <Text>Alertas</Text>
            <Text style={tw("font-bold")}> {totalAlert} </Text>

          </View>

          <View style={tw("w-1/4 h-30 py-5 text-sm bg-primary rounded-md text-white flex-col items-start px-5 gap-2 justify-center font-outfit")}>

            <Text>Riscos Altos</Text>
            <Text style={tw("font-bold")}> {totalRisco} </Text>

          </View>
        </View>

        <View style={tw("border-t border-gray-200 text-primary")}>

          <View style={tw("flex-row mt-5")}>

            <View style={tw("w-1/2 font-outfit  border-r border-gray-200 px-5")}>

              <View style={tw("w-full h-10 flex-col items-center justify-center border-b border-primary text-sm font-bold")}>
                <Text>ALERTAS POR MUNICIPIO</Text>
              </View>

              <View style={tw("flex-col items-center justify-center mt-3 text-sm gap-3")}>

                {alertas.map((value) => (
                  <Text key={value.id}>
                    {`${value.nome} - ${value.Alertas}  ${value.Alertas > 1 ? "Alertas" : "Alerta"}`}
                  </Text>
                ))}


              </View>

            </View>
            <View style={tw("w-1/2 font-outfit  px-5")}>

              <View style={tw("w-full h-10 flex-col items-center justify-center border-b border-primary text-sm font-bold")}>
                <Text>EVOLUÇÃO DOS ALERTAS</Text>
              </View>

              <View style={tw("flex-col items-center justify-center mt-3 text-sm gap-3")}>

                {dataAlertas.map((value) => (
                  <Text key={value.id}>
                    {`${value.data} - ${value.alertas} ${value.alertas > 1 ? "Alertas" : "Alerta"}`}

                  </Text>
                ))}



              </View>

            </View>




          </View>

        </View>






      </View>







    </TemplatePDF>
  )
}