import { beforeEach, describe, expect, it, vi } from 'vitest';
import { EdadService } from './edad.service';

// Agrupa las pruebas del servicio encargado de calcular y validar edades.
describe('EdadService', () => {
  // Instancia del servicio utilizada en cada prueba.
  let service: EdadService;

  beforeEach(() => {
    // Crea una instancia independiente antes de cada prueba para que todas comiencen con el mismo estado.
    service = new EdadService();
  });

  // TODO - Comprueba que la edad se calcula comparando el año de nacimiento con el año actual del sistema.
  it('calcula la edad usando el año actual', () => {
    const anyoNacimiento = 2000;
    const edadEsperada = new Date().getFullYear() - anyoNacimiento;

    expect(service.calcularEdad(anyoNacimiento)).toBe(edadEsperada);
  });

  // TODO Comprueba los dos lados del límite de mayoría de edad: una persona de 17 años no cumple la condición y una de 18 sí la cumple.
  it('valida el límite de mayoría de edad', () => {
    expect(service.esMayorDeEdad(17)).toBe(false);
    expect(service.esMayorDeEdad(18)).toBe(true);
  });

  // TODO Comprueba que el año introducido está dentro de un rango razonable, que no tiene decimales y que no pertenece al futuro.
  it('valida años de nacimiento razonables', () => {
    const anyoFuturo = new Date().getFullYear() + 1;

    expect(service.esAñoDeNacimientoValido(anyoFuturo)).toBe(false);
    expect(service.esAñoDeNacimientoValido(1899)).toBe(false);
    expect(service.esAñoDeNacimientoValido(2000.2)).toBe(false);
    expect(service.esAñoDeNacimientoValido(2020)).toBe(true);
  });

  // spyOn permite observar una llamada a la implementación real de esMayorEdad sin sustituirla. 
  // Así se verifica tanto el resultado como los argumentos.
  it('permite espiar la lógica real del servicio', () => {

    // Definir espía
    const spyEsMayorDeEdad = vi.spyOn(service, 'esMayorDeEdad');
    const resultado = service.esMayorDeEdad(20);
    // Añadir los expect
    expect(spyEsMayorDeEdad).toHaveBeenCalledTimes(1);
    expect(spyEsMayorDeEdad).toHaveBeenCalledWith(20);
    expect(resultado).toBe(true);

    // Restaura el método original para no dejar el espía activo.
    vi.restoreAllMocks();
  });
});
