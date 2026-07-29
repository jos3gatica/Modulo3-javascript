export function createNotification(title, message, type = 'success') {
  return {
    title,
    message,
    type,
    timestamp: new Date().toLocaleString('es-CL')
  };
}
