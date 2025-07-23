function generateRandomNumber (){
    return Math.floor((Math.random() *10) +1)
}

function celsiusToFahrenheit (celsius){
    return (celsius * 9) / 5 + 32;
}

module.exports = {generateRandomNumber, celsiusToFahrenheit}