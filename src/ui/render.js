import { listarCursos, filtrarCursosActivos, buscarCursosConCupo, mostrarResumenCategorias } from '../core/courses.js';

function getFilteredCourses(state) {
  switch (state.activeFilter) {
    case 'active':
      return filtrarCursosActivos(state.courses);
    case 'available':
      return buscarCursosConCupo(state.courses);
    default:
      return listarCursos(state.courses);
  }
}

export function renderPlatformStats(state) {
  const container = document.querySelector('#platform-stats');
  container.innerHTML = `
    <article class="stat-card">
      <span class="meta-text">Versión</span>
      <strong>${state.platform.version}</strong>
    </article>
    <article class="stat-card">
      <span class="meta-text">Usuarios registrados</span>
      <strong>${state.platform.totalUsuarios}</strong>
    </article>
    <article class="stat-card">
      <span class="meta-text">Cursos activos</span>
      <strong>${filtrarCursosActivos(state.courses).length}</strong>
    </article>
    <article class="stat-card">
      <span class="meta-text">Cursos con cupos</span>
      <strong>${buscarCursosConCupo(state.courses).length}</strong>
    </article>
  `;
}

export function renderCourses(state) {
  const courses = getFilteredCourses(state);
  const summary = document.querySelector('#courses-summary');
  const container = document.querySelector('#courses-list');

  summary.textContent = `Mostrando ${courses.length} curso(s) con el filtro: ${state.activeFilter}.`;

  container.innerHTML = courses.map((course) => `
    <article class="course-card">
      <div>
        <h3>${course.nombre}</h3>
        <p>${course.categoria}</p>
      </div>
      <div class="course-meta">
        <span class="badge ${course.activo ? 'badge-active' : 'badge-inactive'}">${course.activo ? 'Activo' : 'Inactivo'}</span>
        <span class="badge">ID ${course.id}</span>
      </div>
      <p>Cupos inscritos: ${course.inscritos} de ${course.cupos}</p>
      <p>Disponibles: ${course.cupos - course.inscritos}</p>
    </article>
  `).join('');
}

export function renderCategorySummary(state) {
  const container = document.querySelector('#categories-summary');
  const summary = mostrarResumenCategorias(state.courses);

  container.innerHTML = Object.entries(summary).map(([categoria, total]) => `
    <article class="summary-card">
      <span class="meta-text">Categoría</span>
      <strong>${categoria}</strong>
      <p>${total} curso(s)</p>
    </article>
  `).join('');
}

export function renderNotifications(state) {
  const container = document.querySelector('#notifications');
  container.innerHTML = state.notifications.map((notification) => `
    <article class="notice ${notification.type === 'error' ? 'is-error' : 'is-success'}">
      <strong>${notification.title}</strong>
      <p>${notification.message}</p>
      <time>${notification.timestamp}</time>
    </article>
  `).join('');
}

export function renderResult(selector, message, type = 'success') {
  const element = document.querySelector(selector);
  element.className = `result-box ${type === 'error' ? 'is-error' : 'is-success'}`;
  element.textContent = message;
}
