const priceFormatter = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'narrowSymbol'
});

export function formatPrice(value: number): string {
  return priceFormatter.format(value);
}
