//import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
 import { ProductService, Product } from './app/services/product.service';
type ProductStatus = 'Đang bán' | 'Ngừng bán';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page__header">
        <div>
          <p class="eyebrow">QUẢN LÝ SẢN PHẨM</p>
          <h1>Danh sách sản phẩm</h1>
          <p class="subtitle">
            Thêm mới, chỉnh sửa, xoá và tìm kiếm sản phẩm ngay trên một màn hình.
          </p>
        </div>

        <div class="search-box">
          <input
            type="text"
            [(ngModel)]="keyword"
            placeholder="Tìm theo mã, tên, danh mục..."
          />
          <button type="button" class="btn btn--ghost" (click)="resetForm()">
            Làm mới form
          </button>
        </div>
      </div>

      <div class="layout">
        <section class="card">
          <div class="card__title-row">
            <h2>{{ editingId ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm mới' }}</h2>
            <span class="badge">{{ editingId ? 'Đang sửa' : 'Tạo mới' }}</span>
          </div>

          <form class="form" (ngSubmit)="saveProduct()">
            <label>
              Mã sản phẩm
              <input
                [(ngModel)]="productCode"
                name="productCode"
                required
                placeholder="VD: SP004"
              />
            </label>

            <label>
              Tên sản phẩm
              <input
                [(ngModel)]="productName"
                name="productName"
                required
                placeholder="VD: Tai nghe Bluetooth"
              />
            </label>

            <label>
              Danh mục
              <input
                [(ngModel)]="category"
                name="category"
                required
                placeholder="VD: Phụ kiện"
              />
            </label>

            <label>
              Giá bán
              <input
                [(ngModel)]="price"
                name="price"
                type="number"
                min="0"
                required
                placeholder="VD: 500000"
              />
            </label>

            <label>
              Tồn kho
              <input
                [(ngModel)]="quantity"
                name="quantity"
                type="number"
                min="0"
                required
                placeholder="VD: 20"
              />
            </label>

            <label>
              Trạng thái
              <select [(ngModel)]="status" name="status">
                <option value="Đang bán">Đang bán</option>
                <option value="Ngừng bán">Ngừng bán</option>
              </select>
            </label>

            <div class="actions">
              <button type="submit" class="btn btn--primary">
                {{ editingId ? 'Cập nhật' : 'Thêm sản phẩm' }}
              </button>
              <button type="button" class="btn btn--ghost" (click)="resetForm()">
                Xóa form
              </button>
            </div>
          </form>
        </section>

        <section class="card">
          <div class="card__title-row">
            <h2>Danh sách sản phẩm</h2>
            <span class="badge">{{ filteredProducts.length }} bản ghi</span>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Mã SP</th>
                  <th>Tên sản phẩm</th>
                  <th>Danh mục</th>
                  <th>Giá</th>
                  <th>Tồn kho</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let p of filteredProducts; let i = index">
                  <td>{{ i + 1 }}</td>
                  <td>{{ p.code }}</td>
                  <td>{{ p.name }}</td>
                  <td>{{ p.category }}</td>
                  <td>{{ p.price | currency:'VND':'symbol':'1.0-0' }}</td>
                  <td>{{ p.quantity }}</td>
                  <td>
                    <span
                      class="status"
                      [class.status--on]="p.status === 'Đang bán'"
                      [class.status--off]="p.status === 'Ngừng bán'"
                    >
                      {{ p.status }}
                    </span>
                  </td>
                  <td class="actions-cell">
                    <div class="row-actions">
                      <button
                        type="button"
                        class="btn btn--sm btn--edit"
                        (click)="editProduct(p)"
                      >
                        Sửa
                      </button>
                      <button
                        type="button"
                        class="btn btn--sm btn--danger"
                        (click)="deleteProduct(p.id)"
                      >
                        Xoá
                      </button>
                    </div>
                  </td>
                </tr>

                <tr *ngIf="filteredProducts.length === 0">
                  <td colspan="8" class="empty">
                    Không có sản phẩm nào phù hợp.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  `,
})
export class AppComponent {
  keyword = '';

  productCode = '';
  productName = '';
  category = '';
  price: number | null = null;
  quantity: number | null = null;
  status: ProductStatus = 'Đang bán';

  editingId: number | null = null;
  private nextId = 4;

  products: Product[] = [
    {
      id: 1,
      code: 'SP001',
      name: 'Bàn phím cơ',
      category: 'Phụ kiện',
      price: 750000,
      quantity: 12,
      status: 'Đang bán',
    },
    {
      id: 2,
      code: 'SP002',
      name: 'Chuột không dây',
      category: 'Phụ kiện',
      price: 320000,
      quantity: 24,
      status: 'Đang bán',
    },
    {
      id: 3,
      code: 'SP003',
      name: 'Màn hình 24 inch',
      category: 'Thiết bị',
      price: 3500000,
      quantity: 8,
      status: 'Ngừng bán',
    },
  ];

  get filteredProducts(): Product[] {
    const key = this.keyword.trim().toLowerCase();

    if (!key) {
      return this.products;
    }

    return this.products.filter((p) => {
      return (
        p.code.toLowerCase().includes(key) ||
        p.name.toLowerCase().includes(key) ||
        p.category.toLowerCase().includes(key) ||
        p.status.toLowerCase().includes(key) ||
        String(p.price).includes(key) ||
        String(p.quantity).includes(key)
      );
    });
  }

  saveProduct(): void {
    if (
      !this.productCode.trim() ||
      !this.productName.trim() ||
      !this.category.trim() ||
      this.price === null ||
      this.quantity === null
    ) {
      alert('Vui lòng nhập đầy đủ thông tin sản phẩm.');
      return;
    }

    const payload: Product = {
      id: this.editingId ?? this.nextId++,
      code: this.productCode.trim(),
      name: this.productName.trim(),
      category: this.category.trim(),
      price: Number(this.price),
      quantity: Number(this.quantity),
      status: this.status,
    };

    if (this.editingId === null) {
      this.products = [payload, ...this.products];
    } else {
      const index = this.products.findIndex((x) => x.id === this.editingId);
      if (index !== -1) {
        this.products[index] = payload;
        this.products = [...this.products];
      }
    }

    this.resetForm();
  }

  editProduct(product: Product): void {
    this.editingId = product.id;
    this.productCode = product.code;
    this.productName = product.name;
    this.category = product.category;
    this.price = product.price;
    this.quantity = product.quantity;
    this.status = product.status;
  }

  deleteProduct(id: number): void {
    const confirmDelete = confirm('Bạn có chắc muốn xoá sản phẩm này không?');
    if (!confirmDelete) return;

    this.products = this.products.filter((x) => x.id !== id);

    if (this.editingId === id) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.editingId = null;
    this.productCode = '';
    this.productName = '';
    this.category = '';
    this.price = null;
    this.quantity = null;
    this.status = 'Đang bán';
  }
}

bootstrapApplication(AppComponent).catch((err) => console.error(err));
