"use strict";
/*class GYM{
    peso: number;
    estatura: number;
    constructor(peso:number, estatura: number){
        this.peso=peso;
        this.estatura=estatura;
    }
    public IMC(): void{
        let estado;
        let imc= (this.peso/(this.estatura*this.estatura));
    if (imc< 18.5){
        estado= "bajo peso";
    }
    else  if(imc>= 18.5 && imc <= 24.9){
        estado= "normal";
    }
    else if (imc >=25 && imc <= 29.9){
        estado= "sobre peso";
    }
    else if (imc>=30){
        estado="obesidad";
    }
    console.log("El IMC es de: "+imc+"y su estado es: "+estado);
    }
}
const cliente = new GYM(105,1.76)
cliente.IMC();
*/
Object.defineProperty(exports, "__esModule", { value: true });
/*class conversor{
    temp: number;
    constructor(temp:number){
        this.temp= temp;
    }
    public FC(): void{
        let F=25
        let fc = ((F-32)/1.8)
    }
    public CF(): void{
        let C=25
        let cf = ((C*1.8)+32)

    }
    public KF(): void{
    let K=25
    let kf = ((K-273.15)*1.8)+32

    }
    public KC(): void{
    let K=25
    let kc = (K-273.15)
    }
}
const temperatura =new conversor(25)
temperatura.CF();
temperatura.FC();
temperatura.KF();
temperatura.KC();
*/
class instituto {
    constructor(nombre, falta) {
        this.nombre = nombre;
        this.falta = falta;
    }
    seleccion() {
        if (this.falta == 1) {
            console.log(this.nombre + " tiene una sancion de $1 por llegada tardia");
        }
        else if (this.falta == 2) {
            console.log(this.nombre + " tiene una sancion de $3 por caminar por los pasillos en horas de clase");
        }
        else if (this.falta == 3) {
            console.log(this.nombre + "tiene una sansion de $5 por no andar vestimenta apropiada");
        }
        else if (this.falta == 4) {
            console.log(this.nombre + "tiene una sancion de $10 por no hacer uso adecuado de las instalaciones");
        }
    }
    infraccion() {
        console.log("El estudiante " + this.nombre + " tiene " + this.falta + " infracciones. Le corresponde una sancion de $" + (this.falta * 2));
    }
}
const estudiante = new instituto("Juan Perez", 3);
estudiante.seleccion();
estudiante.infraccion();
//# sourceMappingURL=index.js.map