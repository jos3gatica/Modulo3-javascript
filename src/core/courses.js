export function listarCursos(cursos) {
  return [...cursos];
}

export function filtrarCursosActivos(cursos) {
  return cursos.filter((curso) => curso.activo);
}

export function buscarCursosConCupo(cursos) {
  return cursos.filter((curso) => curso.activo && curso.inscritos < curso.cupos);
}

export function mostrarResumenCategorias(cursos) {
  return cursos.reduce((acc, curso) => {
    acc[curso.categoria] = (acc[curso.categoria] || 0) + 1;
    return acc;
  }, {});
}
