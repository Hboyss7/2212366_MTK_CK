# 🧁 BakeryHboy Shop - Dự án áp dụng Design Patterns

## 📌 Thông tin dự án
- **Môn học**: Mẫu Thiết Kế (Design Patterns)
- **Sinh viên**: 2212366_BTHieu (Hboy)
- **Kỳ học**: Năm 4 - Kỳ 1
- **Chủ đề**: Website bán bánh ngọt với 3 mẫu thiết kế

## 🎯 Design Patterns được áp dụng

### 1. **Singleton Pattern** 🏪
**File**: `src/lib/patterns/singleton/BakeryShop.ts`

**Mục đích**: Quản lý cửa hàng với một instance duy nhất

**Cách hoạt động**:
- Class `BakeryShop` chỉ có duy nhất một instance trong toàn bộ ứng dụng
- Constructor được đặt private để ngăn việc tạo instance từ bên ngoài
- Sử dụng method `getInstance()` để lấy instance duy nhất
- Quản lý kết nối database và các thao tác CRUD

**Lợi ích**:
- Tiết kiệm tài nguyên hệ thống
- Đảm bảo tính nhất quán của dữ liệu
- Dễ dàng quản lý trạng thái toàn cục

```typescript
const shop = BakeryShop.getInstance(); // Luôn trả về cùng một instance
```

### 2. **Decorator Pattern** 🎨
**File**: `src/lib/patterns/decorator/CakeDecorator.ts`

**Mục đích**: Thêm toppings cho bánh một cách linh hoạt

**Cách hoạt động**:
- Interface `ICake` định nghĩa contract cơ bản
- Class `BasicCake` là component gốc
- Abstract class `CakeDecorator` là decorator cơ sở
- Các concrete decorators: `ChocolateDecorator`, `CreamDecorator`, `FruitDecorator`, `NutDecorator`
- Mỗi decorator tự động cộng giá và mô tả

**Lợi ích**:
- Thêm chức năng động mà không sửa code gốc
- Kết hợp nhiều toppings linh hoạt
- Dễ mở rộng với toppings mới

```typescript
let cake = new BasicCake("Bánh Socola", 100000);
cake = new ChocolateDecorator(cake, 20000);
cake = new CreamDecorator(cake, 15000);
// Tổng: 135,000 VNĐ
```

### 3. **Strategy Pattern** 💳
**File**: `src/lib/patterns/strategy/PaymentStrategy.ts`

**Mục đích**: Hỗ trợ nhiều phương thức thanh toán khác nhau

**Cách hoạt động**:
- Interface `IPaymentStrategy` định nghĩa contract
- Các concrete strategies:
  - `CashPaymentStrategy` - Tiền mặt
  - `CreditCardPaymentStrategy` - Thẻ tín dụng
  - `EWalletPaymentStrategy` - Ví điện tử (MoMo, ZaloPay)
  - `BankTransferPaymentStrategy` - Chuyển khoản
- Class `PaymentContext` quản lý và thực thi strategy

**Lợi ích**:
- Dễ thêm phương thức thanh toán mới
- Tách biệt logic xử lý từng phương thức
- Dễ test và maintain

```typescript
const payment = new PaymentContext(new CreditCardPaymentStrategy());
await payment.executePayment(amount, orderInfo);
```

## 🛠️ Công nghệ sử dụng

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: SQLite
- **ORM**: Prisma
- **Styling**: Tailwind CSS
- **Icons**: React Icons

## 📂 Cấu trúc dự án

```
bakery-shop/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Seed data
├── src/
│   ├── app/
│   │   ├── api/           # API routes
│   │   │   ├── cakes/     # API bánh
│   │   │   ├── toppings/  # API toppings
│   │   │   └── orders/    # API đơn hàng
│   │   ├── cart/          # Trang giỏ hàng
│   │   ├── menu/          # Trang menu
│   │   ├── orders/        # Trang đơn hàng
│   │   ├── layout.tsx     # Layout chính
│   │   └── page.tsx       # Trang chủ
│   └── lib/
│       └── patterns/      # Design Patterns
│           ├── singleton/ # Singleton Pattern
│           ├── decorator/ # Decorator Pattern
│           └── strategy/  # Strategy Pattern
├── package.json
└── README.md
```

## 🚀 Hướng dẫn cài đặt và chạy

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Setup database

```bash
# Tạo database và chạy migrations
npm run db:push

# Seed data mẫu
npm run db:seed
```

### 3. Chạy development server

```bash
npm run dev
```

Mở trình duyệt và truy cập: `http://localhost:3000`

### 4. Các lệnh khác

```bash
# Build production
npm run build

# Start production server
npm start

# Mở Prisma Studio để xem database
npm run db:studio
```

## 📱 Chức năng chính

### 1. Trang chủ (`/`)
- Giới thiệu cửa hàng
- Giải thích 3 design patterns được áp dụng
- Call-to-action đến menu

### 2. Trang Menu (`/menu`)
- Hiển thị danh sách bánh (**Singleton**)
- Chọn bánh và thêm toppings (**Decorator**)
- Thêm vào giỏ hàng
- Tính tổng tiền tự động

### 3. Trang Giỏ hàng (`/cart`)
- Xem sản phẩm đã chọn
- Điều chỉnh số lượng
- Nhập thông tin khách hàng
- Chọn phương thức thanh toán (**Strategy**)
- Đặt hàng

### 4. Trang Đơn hàng (`/orders`)
- Xem danh sách đơn hàng
- Chi tiết từng đơn hàng
- Trạng thái thanh toán

## 🎓 Kiến thức áp dụng

### Design Patterns
- ✅ **Singleton**: Quản lý cửa hàng
- ✅ **Decorator**: Tùy chỉnh bánh với toppings
- ✅ **Strategy**: Phương thức thanh toán

### Web Development
- ✅ Next.js App Router
- ✅ Server Components & Client Components
- ✅ API Routes
- ✅ TypeScript interfaces
- ✅ Responsive design

### Database
- ✅ Prisma ORM
- ✅ SQLite database
- ✅ Relations (one-to-many, many-to-many)
- ✅ Seed data

## 📊 Database Schema

```prisma
Cake (Bánh cơ bản)
├── id, name, description, basePrice, image, category

Topping (Toppings cho decorator)
├── id, name, description, price, type

Order (Đơn hàng)
├── id, customerName, customerEmail, customerPhone
├── totalAmount, paymentMethod, paymentStatus
└── items (OrderItem[])

OrderItem (Chi tiết đơn hàng)
├── id, cakeId, quantity, cakePrice
└── toppings (OrderTopping[])

OrderTopping (Toppings trong đơn hàng)
├── id, toppingId, price
```

## 🎨 UI/UX Features

- ✨ Giao diện hiện đại, responsive
- 🎨 Màu sắc nhẹ nhàng (pink, peach)
- 📱 Tối ưu cho mobile
- ⚡ Loading states
- ✅ Form validation
- 🛒 Shopping cart với localStorage
- 💳 Payment method selection

## 📝 Ghi chú

### Điểm mạnh của dự án:
1. Áp dụng đúng và đầy đủ 3 design patterns
2. Code có comments giải thích rõ ràng
3. UI/UX đẹp, dễ sử dụng
4. Có thể demo trực tiếp
5. Database đầy đủ, có seed data

### Hướng phát triển:
- [ ] Thêm authentication
- [ ] Admin dashboard
- [ ] Email notification
- [ ] Payment gateway integration
- [ ] Order tracking
- [ ] Rating & reviews

## 👨‍💻 Tác giả

- **Sinh viên**: 2212366_BTHieu (Hboy)
- **Lớp**: Mẫu Thiết Kế - Năm 4 Kỳ 1

## 📜 License

Dự án mẫu thiết kế được làm bởi Hboy

---

**Made with ❤️ and ☕ by Hboy for Design Patterns Course**
