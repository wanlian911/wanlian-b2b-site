// Dữ liệu sản phẩm tiếng Việt (vi)
// Khóa theo cùng slug với bảng gốc tiếng Anh (src/utils/products.ts).
import type { Product } from './products';
import { productsViPart1 } from './vi-parts/part1';
import { productsViPart2 } from './vi-parts/part2';
import { productsViPart3 } from './vi-parts/part3';
import { productsViPart4 } from './vi-parts/part4';

export const productsViBySlug: Record<string, Product> = {
  ...productsViPart1,
  ...productsViPart2,
  ...productsViPart3,
  ...productsViPart4
};

export const productsVi: Product[] = Object.values(productsViBySlug);
