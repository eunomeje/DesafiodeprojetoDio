//Objetivo: Criar uma variavel para armazenar o nome

let nickname = " Aalkbab"

//variavel para armazenar a experiência de um herói(xp)
let xp = 2.000 ;

//Estrutura de Decisão,operadores e laços de repetição

if(xp < 1000){
  console.log("Ferro")
}else if(xp >= 1.001 && xp <= 2.000){
  console.log("Bronze")
}else if(xp >= 2.001 && xp <= 5.000){
  console.log("Prata Ouro")
}else if(xp >= 5.001 && xp <= 8.000){
console.log("Platina Diamante")
}else if(xp >= 8.001 && xp <= 9.000){
  console.log("Ascendente")
}else if(xp <= 9001 && xp <= 10.000){
console.log("Imortal")
}else if(xp >= 10.001){
  console.log("Radiante")
}

let cxp = 0
while(cxp < 5){
  console.log(" Herói de nome  " + nickname  + "  está no nível de ferro com "  + cxp)
  cxp++
}

