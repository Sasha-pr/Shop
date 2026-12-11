export const DEFAULT_FILTERS = {
  category: '',
  style: '',
  color: '',
  size: '',
  minPrice: 50,
  maxPrice: 300,
  sort: 'popular',
  onSale: false,
};

export const PRICE_MIN = 50;
export const PRICE_MAX = 300;
export const PAGE_SIZE = 9;

export function filterProducts(products, filters, search, nameOf = (p) => p.name) {
  const query = search.trim().toLowerCase();
  const list = products.filter((p) => {
    const label = `${p.name} ${nameOf(p)}`.toLowerCase();
    return (
      (!filters.category || p.category === filters.category) &&
      (!filters.style || p.style === filters.style) &&
      (!filters.color || p.color === filters.color || p.colors?.includes(filters.color)) &&
      (!filters.size || p.sizes.includes(filters.size)) &&
      (!filters.onSale || p.oldPrice) &&
      p.price >= (filters.minPrice ?? PRICE_MIN) &&
      p.price <= (filters.maxPrice ?? PRICE_MAX) &&
      (!query || label.includes(query))
    );
  });
  if (filters.sort === 'priceAsc') list.sort((a, b) => a.price - b.price);
  else if (filters.sort === 'priceDesc') list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => b.rating - a.rating || a.name.localeCompare(b.name));
  return list;
}

export function pageNumbers(page, count) {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  if (page <= 3) return [1, 2, 3, '…', count - 2, count - 1, count];
  if (page >= count - 2) return [1, 2, '…', count - 2, count - 1, count];
  return [1, '…', page - 1, page, page + 1, '…', count];
}
