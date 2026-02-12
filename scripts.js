/* Lógica de Programação 
-Falar a lingua do computador
Algoritmo
 - Receira de bolo. Os passos na sequencia certa

 JavaScript
     -Variáveis
     -Funções
     -Como se comunicar com o HTML
          Manipular a DOM

          [x]Saber quando o botão foi clicado
          [x]Pegar o texto do usuario digitou
          [x]Mando para o servidor traduzir
          [x]Receber a resposta do servidor (tradução)
          [x]Colocar o texto na tela

          Fase 2 
          [x]Escolher o idioma
          []Traduzir o idioma (Captar a voz) / IA
          []Fernanda GANHAR DINHEIRO
          []Última palavara chave    

          padrao= https://api.mymemory.translated.net/get?q=
          traduzir = hello World!
          idioma = &langpair=pt-BR|en
     */

//pegando o texto dentro do text area
let inputTexto = document.querySelector(".input-texto")
let traducao = document.querySelector(".traducao")
let idioma = document.querySelector(".idioma")



async function traduzir() {

    //endereco do servidor com o tesxto que eu quero traduzir
    let endereco = "https://api.mymemory.translated.net/get?q="
        + inputTexto.value
        + "&langpair=pt-BR|"
        + idioma.value

    //resposta do servidor
    let resposta = await fetch(endereco)

    //converto a resposta para um formato mais amigavel
    let dados = await resposta.json()

    traducao.innerHTML = dados.responseData.translatedText




}

function ouvirVoz() {
    //ferramenta de transcrição de audio
    let voz = window.webkitSpeechRecognition

    //Deixando ela PRONTA PARA USO
    let reconhecimentoVoz = new voz()

    //Configurando a ferramenta
    reconhecimentoVoz.lang = "pt-BR"


    //Me avise quando ele terminou de transcrever a voz
    reconhecimentoVoz.onresult = (evento) => {
      let textoTranscricao = evento.results [0] [0].transcript

      inputTexto.textContent = textoTranscricao
      
      traduzir()

      console.log(textoTranscricao)
      
    }

    reconhecimentoVoz.start()

}7