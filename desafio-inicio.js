let nomeHeroi = "Homem-Aranha";
let xp = 10001;

if(xp < 1000) {
    console.log(`O Herói de nome ** ${nomeHeroi} **  está no nível  ** ${xp} Ferro **`)
} else if(xp >= 1001 && xp <= 2000) {
    // Se XP for entre 1.001 e 2.000 = Bronze
    console.log(`O Herói de nome ** ${nomeHeroi} **  está no nível  ** ${xp} Bronze **`)
} else if(xp >= 2001 && xp <= 5000) {
    // Se XP for entre 2.001 e 5.000 = Prata
    console.log(`O Herói de nome ** ${nomeHeroi} **  está no nível  ** ${xp} Prata **`)
} else if(xp >= 5001 && xp <= 7000){
// Se XP for entre 5.001 e 7.000 = Ouro
    console.log(`O Herói de nome ** ${nomeHeroi} **  está no nível  ** ${xp} Ouro **`)
} else if(xp >= 7001 && xp <= 8000) {
    // Se XP for entre 7.001 e 8.000 = Platina
    console.log(`O Herói de nome ** ${nomeHeroi} **  está no nível  ** ${xp} Platina **`)
} else if(xp >= 8001 && xp <= 9000) {
    // Se XP for entre 8.001 e 9.000 = Ascendente
    console.log(`O Herói de nome ** ${nomeHeroi} **  está no nível  ** ${xp} Ascemdente **`)
} else if(xp >= 9001 && xp >= 10000) {
   // Se XP for entre 9.001 e 10.000= Imortal
    console.log(`O Herói de nome ** ${nomeHeroi} **  está no nível  ** ${xp} Imortal **`)
} else if(xp >= 10001){
    // Se XP for maior ou igual a 10.001 = Radiante
    console.log(`O Herói de nome ** ${nomeHeroi} **  está no nível  ** ${xp} Radiante **`)
}
    

   


