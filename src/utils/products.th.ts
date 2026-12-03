// Thai (th) product data - TH locale.
// Keyed by the same slug as the English source (src/utils/products.ts).
// EN source stays untouched; TH pages consume this file.
import type { Product } from './products';
import { productsThPart1 } from './th-parts/part1';
import { productsThPart2 } from './th-parts/part2';
import { productsThPart3 } from './th-parts/part3';
import { productsThPart4 } from './th-parts/part4';

export const productsThBySlug: Record<string, Product> = {
  ...productsThPart1,
  ...productsThPart2,
  ...productsThPart3,
  ...productsThPart4
};

export const productsTh: Product[] = Object.values(productsThBySlug);
