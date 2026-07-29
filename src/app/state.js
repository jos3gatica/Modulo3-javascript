import { courses, platformInfo } from '../data/courses.js';

export const state = {
  courses,
  platform: { ...platformInfo },
  users: [],
  activeFilter: 'all',
  notifications: []
};

export function addUser(user) {
  state.users.push(user);
  state.platform.totalUsuarios = state.users.length;
}

export function addNotification(notification) {
  state.notifications.unshift(notification);
  state.notifications = state.notifications.slice(0, 5);
}

export function setActiveFilter(filter) {
  state.activeFilter = filter;
}
