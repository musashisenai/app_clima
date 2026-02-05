// importar o React e os hooks useEffect e useState
import React, {useEffect, useState} from "react";

// importa componentes básicos do React Native
import { Image, StyleSheet, Text, View } from "react-native";

function App(): React.JSX.Element{
  // Estado que armazena o nome da cidade
  const [city , setCity] = useState<string>("Presidente Epitácio");

  // Estado que armazena a umidade
  const [humidity, setHumidity] = useState<string>("15");

  // Estado que armazena a condição do clima
  const [condition, setCondition] = useState<string>("Ensolarado");

  // Estado que armazena a probabilidade de chuva
  const [rainProbability, setRainProbability] = useState<string>("30");

  // Estado que armazena a sensação térmica
  const [feelsLike, setFeelsLike] = useState<string>("41");

  // Estado que armazena a temperatura atual
  const [temperatura, setTemperatura] = useState<string>("37");

  // Estado booleano para controlar se é dia ou noite
  const [night, setNight] = useState<boolean>(false);

  function isNight(){
    // Obtém a hora a tual (0 a 23)
    const hour = new Date().getHours();
    console.log(hour);

    // Se for após 18h ou antes das 6h, considera noite
    if (hour >= 18 || hour < 6){
      setNight(true);
    }
    else{
      setNight(false);
    }
  }

  // Hook que vai ser executado a cada minuto
  useEffect(() => {
    // Executa a verificação assim que o app abre
    isNight();

    // Cria um intervalo que verifica a cada 1 minuto
    const intervalId = setInterval( ()=>{
      isNight();
    }, 60000);

    // Função de limpeza: remove o intervalo ao desmontar o componente
    return() => {
      clearInterval(intervalId);
    };
  }, []);

  // Renderização do componente
  return (
    //Container principal com fundo dinâmico (dia ou noite
    <View
          style={[
        styles.container,
        styles.containerBgDay
      ]}
    >

      {/* cabeçalho com o nome da cidade */}
      <View style={styles.header}>
        <Text style={styles.city}>{city}</Text>
      </View>

      {/* container com temperatura e icone */}
      <View style={styles.detailsContanier}>
        <Text style={styles.temperatura}>{temperatura}</Text>
        <Image
        source={require('./assets/images/icon3.png')}
        style={styles.weatherIcon}
        />
      </View>

      {/* Informações adicionais do clima */}
      <View>
        <Text style={styles.weaterCondition}>{condition}</Text>
        <Text style={styles.text}>Sensação Térmica: {feelsLike} ºC</Text>
        <Text style={styles.text}>Probabilidade de chuva: {rainProbability}%</Text>
        <Text style={styles.text}>Umidade: {humidity}%</Text>
      </View>

      {/* Imagem decorativa no rodapé */}
      <Image
      source={require('./assets/images/cidade.png')}
      style={styles.bottomImage}
      />
    </View>
  );
}

// Estilos do aplicativo
const styles = StyleSheet.create({
  
  // Container principal
  container: {
    flex: 1,
    padding: 20
  },

  containerBgDay:{
    backgroundColor: '#09d3f3'
  },
  // cor de fundo durante a noite
  containerBgNight:{
    backgroundColor: '#333'
  },
  // Imagem fixa no rodapé da tela
  bottomImage:{
    width:'115%',
    position: 'absolute',
    bottom: 0,
    resizeMode:'cover',
    height: '57%'
  },

  // Cabeçalho
  header:{
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20
  },

  // Texto do nome da cidade
  city:{
    fontWeight:'bold',
    color:'#fff',
    fontSize: 25
  },

  // Icone do clima
  weatherIcon:{
    width:100,
    height:100,
    alignSelf: 'flex-end',
    marginBottom: 20,
    flexDirection: 'row'
  },

  // Container da temperatura e ícone
  detailsContanier:{
    flexDirection:'row',
    justifyContent:'space-between'
  },

  // Texto da condição climática
  weaterCondition: {
    fontSize: 18,
    fontWeight: 'bold',
    alignSelf: 'flex-end',
    marginBottom: 20,
    color: '#fff'
  },

  // Texto da temperatura
  temperatura: {
    fontSize: 55,
    marginBottom: 20,
    color: '#fff'
  },

  // Texto padrão das informações
  text:{
    fontSize: 17,
    color: '#fff',
    marginBottom: 10,
    fontStyle: 'italic'
  },
});

// Exporta o componente para uso no app
export default App;