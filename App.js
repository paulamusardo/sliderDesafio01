import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableHighlight, 
  TextInput, 
  Alert, 
  StyleSheet, 
  SafeAreaView 
} from 'react-native';
import Slider from '@react-native-community/slider';

// ==========================================
// 1. COMPONENTE CABEÇALHO
// ==========================================
function Cabecalho() {
  // Substitua o link abaixo pela sua imagem (ou use require('./img/logo1.png') se for local)
  let logo1 = { uri: 'https://cdn-icons-png.flaticon.com/512/3242/3242120.png' }; 
  let texto = "Componente Slider";

  return (
    <View style={estilos.cabecalho}>
      <Image source={logo1} style={estilos.imgCabecalho} />
      <Text style={estilos.textoCabecalho}>{texto}</Text>
    </View>
  );
}

// ==========================================
// 2. COMPONENTE CONTEÚDO
// ==========================================
function Conteudo() {
  let corInicialFundoApp = '#FFC0CB'; // Pink
  let corInicialTxtConteudo = '#C71585'; // MediumVioletRed

  const [corFundoCxTxt, setCorFundoCxTxt] = useState('#FFF0F5');
  const [corDeFundoApp, setCorFundoApp] = useState(corInicialFundoApp);
  const [corDoTexto, setCorDoTexto] = useState(corInicialTxtConteudo);
  const [nome, setNome] = useState("");

  let textoConteudo = "O componente Slider permite que o usuário escolha um valor de um " +
    "intervalo predefinido de valores, arrastando um botão ao longo de uma linha do " +
    "controle deslizante, como mostrado nas figuras ao lado. Verifique o exemplo abaixo:\n";

  function verifica() {
    if (nome !== "") {
      Alert.alert("Olá, " + nome + "!", "Experimente deslizar os componentes abaixo e trocar os padrões de cores iniciais do app!");
    } else {
      Alert.alert("Aviso", "Você precisa digitar seu nome na caixa de texto correspondente!");
    }
  }

  function corDeFoco() { setCorFundoCxTxt('#FFB6C1'); }
  function corNormal() { setCorFundoCxTxt('#FFF0F5'); }
  function alteraNome(texto) { setNome(texto); }

  function deslizaSlider1(index) {
    var randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setCorDoTexto(randomColor);
  }

  function deslizaSlider2(index) {
    let randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setCorFundoApp(randomColor);
  }

  return (
    <View style={[estilos.conteudo, { backgroundColor: corDeFundoApp }]}>
      <Text style={[estilos.textoConteudo, { color: corDoTexto }]}>{textoConteudo}</Text>
      
      <Text style={[estilos.textoConteudo, { color: corDoTexto }]}>Digite seu nome:</Text>
      <TextInput 
        style={[estilos.entradaTextoConteudo, { backgroundColor: corFundoCxTxt }]}
        onFocus={corDeFoco} 
        onBlur={corNormal} 
        value={nome} 
        onChangeText={alteraNome} 
      />

      <Text style={[estilos.textoConteudo, { color: corDoTexto }]}>Deslize o Slider abaixo:</Text>
      <Slider 
        style={{ width: '100%', marginTop: 10, marginBottom: 20 }} 
        step={5}
        minimumValue={0} 
        maximumValue={100}
        minimumTrackTintColor="#FF1493"
        maximumTrackTintColor="#FFE4E1"
        thumbTintColor="#FF1493"
        onValueChange={deslizaSlider1} 
      />

      <Text style={[estilos.textoConteudo, { color: corDoTexto }]}>Deslize o Slider abaixo:</Text>
      <Slider 
        style={{ width: '100%', marginTop: 10, marginBottom: 20 }} 
        step={10}
        minimumValue={0} 
        maximumValue={100}
        minimumTrackTintColor="#FFF"
        maximumTrackTintColor="#C71585"
        thumbTintColor="#C71585"
        onValueChange={deslizaSlider2} 
      />

      <TouchableHighlight 
        onPress={verifica} 
        style={estilos.botaoConteudo}
        underlayColor="#C71585"
      >
        <Text style={{ color: '#FFF', fontWeight: "bold", textAlign: 'center' }}>
          CLIQUE AQUI
        </Text>
      </TouchableHighlight>
    </View>
  );
}

// ==========================================
// 3. COMPONENTE RODAPÉ
// ==========================================
function Rodape() {
  let logo2 = { uri: 'https://cdn-icons-png.flaticon.com/512/3242/3242120.png' }; 

  return (
    <View style={estilos.rodape}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Image source={logo2} style={estilos.imgRodape} />
        {/* === SEU NOME AQUI === */}
        <Text style={estilos.textoRodape}>Paula Musardo</Text>
      </View>
      <Text style={estilos.textoRodape}>2026</Text>
    </View>
  );
}

// ==========================================
// 4. COMPONENTE PRINCIPAL (APP)
// ==========================================
export default function App() {
  return (
    <SafeAreaView style={estilos.area_fundo}>
      <Cabecalho />
      <Conteudo />
      <Rodape />
    </SafeAreaView>
  );
}

// ==========================================
// 5. ESTILOS
// ==========================================
const estilos = StyleSheet.create({
  area_fundo: {
    flex: 1,
    backgroundColor: '#FF69B4', // Rosa choque
  },
  cabecalho: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 20,
  },
  imgCabecalho: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
    backgroundColor: '#fff' // Fundo branco caso a imagem seja vazada
  },
  textoCabecalho: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF', 
  },
  conteudo: {
    flex: 1,
    marginHorizontal: 15,
    borderRadius: 20,
    padding: 20,
  },
  textoConteudo: {
    fontSize: 16,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  entradaTextoConteudo: {
    borderWidth: 1,
    borderColor: '#FF1493',
    height: 45,
    paddingHorizontal: 10,
    borderRadius: 4,
    marginBottom: 15,
  },
  botaoConteudo: {
    backgroundColor: '#FF1493', 
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    width: 150,
    alignSelf: 'center',
    marginTop: 20,
  },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#FFB6C1', 
  },
  imgRodape: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: '#fff'
  },
  textoRodape: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8B0A50', 
  }
});