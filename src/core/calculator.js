export function sumar(a, b) {
  return a + b;
}

export function restar(a, b) {
  return a - b;
}

export function multiplicar(a, b) {
  return a * b;
}

export function dividir(a, b) {
  if (b === 0) {
    return 'Error: no se puede dividir entre 0';
  }
  return a / b;
}

export function calcularOperacion(num1, num2, operacion) {
  switch (operacion.toLowerCase()) {
    case 'suma':
      return sumar(num1, num2);
    case 'resta':
      return restar(num1, num2);
    case 'multiplicacion':
    case 'multiplicación':
      return multiplicar(num1, num2);
    case 'division':
    case 'división':
      return dividir(num1, num2);
    default:
      return 'Operación no reconocida.';
  }
}
