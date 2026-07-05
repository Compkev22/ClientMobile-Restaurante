export function getInitials(name, surname) {
  const first = (name || '').trim().charAt(0).toUpperCase();
  const second = (surname || '').trim().charAt(0).toUpperCase();
  return first + second || '?';
}

export function formatCurrency(amount) {
  return `Q${Number(amount).toFixed(2)}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('es-GT', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('es-GT', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
