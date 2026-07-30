
/* Capturando el boton Converter */
const convertButton = document.querySelector(".convert-button");

/* Capturando el valor del select */
const currencySelect = document.querySelector(".currency-select");

let rates = {};
let ratescripto = {};


/* Capturando cualquier cambio del select  y llamando a la función changeCurrency */
currencySelect.addEventListener("change", () => {
    changeCurrency();
});


/* Activando el llamado a  la funcion convertValues al clicar en el boton */
convertButton.addEventListener("click", () => {
    convertValues();
});


 /* CAMBIANDO EL LOGO Y NOMBRE DE LA MONEDA SELECCIONADA */
  function changeCurrency() {
        const currencyName = document.getElementById("name-tocovert");
        const currencyLogo = document.getElementById("logo_to_convert");

        if (currencySelect.value === "USD") {
            currencyName.innerHTML = "Dólar americano";
            currencyLogo.src = "./assets/estados-unidos.png";

        } else if (currencySelect.value === "EUR") {
            currencyName.innerHTML = "Euro";
            currencyLogo.src = "./assets/euro.png";

        }else if (currencySelect.value === "GBP") {
            currencyName.innerHTML = "Libra Esterlina";
            currencyLogo.src = "./assets/libra.png";
        } else if (currencySelect.value === "BTC") {
            currencyName.innerHTML = "Bitcoin";
            currencyLogo.src = "./assets/bitcoin.png";
        }
      
        /* Llamada a la funcion convertValues para efectuar la conversion 
        sin clicar en el boton Converter */
       convertValues();

    }

/* API de cotizaciones para mantener los valores atualizados  */
    async function obtenerCotizaciones() {
    const response = await fetch("https://open.er-api.com/v6/latest/BRL");
    const data = await response.json();

    rates = data.rates;

      return data; 
    //console.log(rates);
}
 /* API de Cripto monedas  */
    async function obtenerCripto() {
    const response = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl");
    const datacripto = await response.json();

    ratescripto = datacripto.bitcoin.brl;
     //console.log( ratescripto);
      return datacripto.bitcoin.brl; 
     
}

 

    /*  FUNÇÃO PARA CONVERTER VALORES */
  async function convertValues() {
    const inputValue = document.querySelector(".input-currency").value
    const currencyValueReal = document.querySelector(".currency-value-real");

    //const currencyToConvert = document.querySelector(".currency-name-toconvert");
    const currencyValue = document.querySelector(".currency-value-convertido");

    //Esperando la API para obtener los valores actualizados de las divisas
    const data = await obtenerCotizaciones();
    const bitcoin = await obtenerCripto();
    //console.log(rates);

    /* VALOR DA DIVESA */
    const dolartoday = data.rates.USD;
    const eurotoday = data.rates.EUR;
    const libraSterlingToday = data.rates.GBP;
    const bitcoinToday = bitcoin;

    /*MOSTRANDO VALOR CONVERTIDO NA TELA  */

    currencyValueReal.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputValue);



    if (currencySelect.value === "USD") {

        currencyValue.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputValue * dolartoday);

    } else if (currencySelect.value === "EUR") {

        currencyValue.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputValue * eurotoday);

    }else if (currencySelect.value === "GBP") {
        currencyValue.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inputValue * libraSterlingToday);


    }else if (currencySelect.value === "BTC") {
        currencyValue.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(inputValue * bitcoinToday);
    }       

}