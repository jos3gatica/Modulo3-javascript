import { state, addNotification } from './state.js';
import { bindEvents } from '../ui/events.js';
import { renderCategorySummary, renderCourses, renderNotifications, renderPlatformStats } from '../ui/render.js';
import { createNotification } from '../ui/notifications.js';

function init() {
  renderPlatformStats(state);
  renderCourses(state);
  renderCategorySummary(state);
  addNotification(createNotification('Sistema', 'La interfaz del proyecto está lista para usarse.'));
  renderNotifications(state);
  bindEvents(state);
}

init();
