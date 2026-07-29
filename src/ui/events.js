import { calcularOperacion } from '../core/calculator.js';
import { registrarUsuario } from '../core/users.js';
import { addNotification, addUser, setActiveFilter } from '../app/state.js';
import { renderCourses, renderNotifications, renderPlatformStats, renderResult } from './render.js';
import { createNotification } from './notifications.js';

export function bindEvents(state) {
  const calculatorForm = document.querySelector('#calculator-form');
  const registerForm = document.querySelector('#register-form');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let activeTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'dark';

  root.setAttribute('data-theme', activeTheme);
  updateThemeToggle(themeToggle, activeTheme);

  calculatorForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(calculatorForm);
    const num1 = Number(formData.get('num1'));
    const num2 = Number(formData.get('num2'));
    const operation = String(formData.get('operation'));

    if (Number.isNaN(num1) || Number.isNaN(num2)) {
      const message = 'Debes ingresar valores numéricos válidos.';
      renderResult('#calculator-result', message, 'error');
      addNotification(createNotification('Calculadora', message, 'error'));
      renderNotifications(state);
      return;
    }

    const result = calcularOperacion(num1, num2, operation);
    const type = typeof result === 'string' && result.toLowerCase().includes('error') ? 'error' : 'success';
    renderResult('#calculator-result', `Resultado: ${result}`, type);
    addNotification(createNotification('Calculadora', `Operación ${operation} ejecutada.`, type));
    renderNotifications(state);
  });

  calculatorForm.addEventListener('reset', () => {
    const resultBox = document.querySelector('#calculator-result');
    resultBox.textContent = '';
    resultBox.className = 'result-box';
  });

  registerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(registerForm);
    const userResult = registrarUsuario(String(formData.get('username')));

    if (userResult.error) {
      renderResult('#register-result', userResult.error, 'error');
      addNotification(createNotification('Registro', userResult.error, 'error'));
      renderNotifications(state);
      return;
    }

    addUser(userResult);
    renderResult('#register-result', `Usuario registrado: ${userResult.nombre} (${userResult.fechaRegistro})`, 'success');
    addNotification(createNotification('Registro', `Se registró a ${userResult.nombre}.`, 'success'));
    renderPlatformStats(state);
    renderNotifications(state);
    registerForm.reset();
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      setActiveFilter(filter);
      renderCourses(state);
    });
  });

  themeToggle.addEventListener('click', () => {
    activeTheme = activeTheme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', activeTheme);
    updateThemeToggle(themeToggle, activeTheme);
  });
}

function updateThemeToggle(button, theme) {
  button.innerHTML = theme === 'dark'
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
  button.setAttribute('aria-label', `Cambiar a modo ${theme === 'dark' ? 'claro' : 'oscuro'}`);
}
