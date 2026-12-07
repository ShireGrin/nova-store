export function discountLabel(discountPercentage?: number): string {
  if (discountPercentage === undefined || discountPercentage === null || !Number.isFinite(discountPercentage)) {
    return '';
  }
  const rounded = Math.round(discountPercentage);
  if (rounded <= 0) {
    return '';
  }
  return `−${rounded}%`;
}

export function discountedPrice(price: number, discountPercentage?: number): number | null {
  if (!Number.isFinite(price)) {
    return null;
  }
  if (discountPercentage === undefined || discountPercentage === null || !Number.isFinite(discountPercentage)) {
    return null;
  }
  if (discountPercentage <= 0 || discountPercentage >= 100) {
    return null;
  }
  return price * (1 - discountPercentage / 100);
}

export function effectivePrice(price: number, discountPercentage?: number): number {
  const discounted = discountedPrice(price, discountPercentage);
  return discounted === null ? price : discounted;
}

export function ratingString(rating?: number): string {
  if (rating === undefined || rating === null || !Number.isFinite(rating)) {
    return '';
  }
  return rating.toFixed(1);
}

export function ratingFillPercent(rating?: number, max = 5): number {
  if (rating === undefined || rating === null || !Number.isFinite(rating) || max <= 0) {
    return 0;
  }
  const clamped = Math.min(Math.max(rating, 0), max);
  return Math.round((clamped / max) * 100);
}

export function formatDimensions(dimensions?: { width: number; height: number; depth: number }): string {
  if (!dimensions) {
    return '';
  }
  const { width, height, depth } = dimensions;
  if (![width, height, depth].every((value) => Number.isFinite(value))) {
    return '';
  }
  return `${width.toFixed(1)} × ${height.toFixed(1)} × ${depth.toFixed(1)}`;
}

const dateFormatter = new Intl.DateTimeFormat('es-MX', {
  day: '2-digit',
  month: 'short',
  year: 'numeric'
});

export function formatDateEsMx(isoDate?: string): string {
  if (!isoDate) {
    return '';
  }
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return '';
  }
  return dateFormatter.format(parsed);
}

export type StockTone = 'out' | 'low' | 'ok';

export function stockTone(stock?: number): StockTone {
  if (stock === undefined || stock === null || !Number.isFinite(stock)) {
    return 'ok';
  }
  if (stock <= 0) {
    return 'out';
  }
  if (stock <= 10) {
    return 'low';
  }
  return 'ok';
}

export function stockLabel(stock?: number): string {
  const tone = stockTone(stock);
  if (tone === 'out') {
    return 'Agotado';
  }
  if (tone === 'low') {
    return `Pocas unidades: ${stock}`;
  }
  return `${stock} disponibles`;
}

export function humanizeLabel(value?: string): string {
  if (!value) {
    return '';
  }
  const cleaned = value.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  if (!cleaned) {
    return '';
  }
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function translatePolicy(text?: string): string {
  if (!text) {
    return '';
  }
  const trimmed = text.trim();
  const lower = trimmed.toLowerCase();

  if (lower === 'no warranty') {
    return 'Sin garantía';
  }
  if (lower === 'lifetime warranty') {
    return 'Garantía de por vida';
  }
  if (lower === 'ships overnight') {
    return 'Envío en 24 h';
  }

  const returnMatch = lower.match(/^(\d+)\s+days?\s+return\s+policy$/);
  if (returnMatch) {
    return `Devoluciones hasta ${returnMatch[1]} días`;
  }

  const warrantyMatch = lower.match(/^(\d+)\s+(years?|months?)\s+warranty$/);
  if (warrantyMatch) {
    const amount = warrantyMatch[1];
    const unit = warrantyMatch[2].startsWith('year') ? 'años' : 'meses';
    return `Garantía de ${amount} ${unit}`;
  }

  return trimmed;
}
