export function slugify(value = '') {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function parseLines(value = '') {
  return value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseFaqLines(value = '') {
  return parseLines(value).map((line) => {
    const [question, answer] = line.split('|').map((part) => part?.trim());
    return { question: question || '', answer: answer || '' };
  });
}

export function formatDate(dateString) {
  if (!dateString) return '';
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(dateString));
}

export function stars(count = 5) {
  return Array.from({ length: count }, (_, index) => index + 1);
}
