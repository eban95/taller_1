// ejercicio pruebas unitarias - karma - jasmine
import { TestBed } from '@angular/core/testing'; //configua e inicializa entorno de pruebas 
import { Suma } from './suma'; // el servicio que quiero probar

/* 

bloque de pruebas: agrupa las pruebas que usted quiera hacerle a la funsion
**describe**

caso individual: un caso individual que quiere testear

*/

/* 
1. definir el bloque de pruebas con DESCRIBE
2. Configurar su entorno con TESTBED y definir el servicio que quiero probar
3. definir el caso de prueba
*/
//1. definir el bloque de pruebas con DESCRIBE
describe('Bloque de prubas: Metodo suma', () => { 
    //2. configurar el entorno de pruebas
    let service : Suma; 

    //Coja mi metodo suma y llevelo al entorno de pruebas
    beforeEach(() => { //ejecutar estas lineas de codigo antes de cada casi de prueba
        TestBed.configureTestingModule({}); 
        service = TestBed.inject(Suma);
});

    //3. definir el caso de prueba
    it('deberia sumar dos numeros positivos', () => {  
        expect(service.metodoSuma(3, 2)).toBe(5); //define que debe pasar
    });

    it('deberia sumar dos numeros negativos', () => {
        expect(service.metodoSuma(-3, -5)).toBe(-8); //define que debe pasar
    });

    it('deberia sumar un numero positivo y un numero negativos', () => {
        expect(service.metodoSuma(-8, 5)).toBe(-3); //define que debe pasar
    });

});