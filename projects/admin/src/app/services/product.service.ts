export type ProductStatus = 'Đang bán' | 'Ngừng bán';

export interface Product {
  id: number;
  code: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  status: ProductStatus;
}

export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      code: 'SP001',
      name: 'Bàn phím cơ',
      category: 'Phụ kiện',
      price: 750000,
      quantity: 12,
      status: 'Đang bán',
    },
  ];

  async getAll(): Promise<Product[]> {
    return [...this.products];
  }
}