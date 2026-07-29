export function registrarUsuario(nombre) {
  if (!nombre || nombre.trim() === '') {
    return { error: 'Nombre inválido.' };
  }

  return {
    nombre: nombre.trim(),
    fechaRegistro: new Date().toLocaleString('es-CL'),
    estado: 'activo'
  };
}
