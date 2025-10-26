# 📚 GIẢI THÍCH CHI TIẾT VỀ DESIGN PATTERNS

## MỤC LỤC
1. [Singleton Pattern](#1-singleton-pattern)
2. [Decorator Pattern](#2-decorator-pattern)
3. [Strategy Pattern](#3-strategy-pattern)
4. [Ứng dụng trong dự án](#4-ứng-dụng-trong-dự-án)

---

## 1. SINGLETON PATTERN 🏪

### 📖 Khái niệm
Singleton là một Creational Design Pattern đảm bảo một class chỉ có duy nhất một instance và cung cấp một điểm truy cập toàn cục đến instance đó.

### 🎯 Mục đích
- Đảm bảo chỉ có một instance của class trong toàn bộ ứng dụng
- Cung cấp global access point
- Kiểm soát việc khởi tạo instance

### 📐 Cấu trúc
```
┌─────────────────────────────┐
│      BakeryShop             │
├─────────────────────────────┤
│ - instance: BakeryShop      │ (static, private)
│ - prisma: PrismaClient      │ (private)
├─────────────────────────────┤
│ - constructor()             │ (private)
│ + getInstance(): BakeryShop │ (static, public)
│ + getDatabase()             │
│ + getAllCakes()             │
│ + createOrder()             │
└─────────────────────────────┘
```

### 💻 Code Implementation

```typescript
export class BakeryShop {
  private static instance: BakeryShop;  // ① Biến static lưu instance duy nhất
  private prisma: PrismaClient;

  // ② Constructor private - ngăn tạo instance từ bên ngoài
  private constructor() {
    this.prisma = new PrismaClient();
    console.log('🏪 BakeryShop instance created');
  }

  // ③ Method static public - điểm truy cập duy nhất
  public static getInstance(): BakeryShop {
    if (!BakeryShop.instance) {
      BakeryShop.instance = new BakeryShop();
    }
    return BakeryShop.instance;
  }

  // ④ Các method nghiệp vụ
  public async getAllCakes() { ... }
  public async createOrder() { ... }
}

// ⑤ Sử dụng
const shop1 = BakeryShop.getInstance();
const shop2 = BakeryShop.getInstance();
console.log(shop1 === shop2); // true - cùng một instance
```

### ✅ Ưu điểm
1. **Tiết kiệm tài nguyên**: Chỉ tạo một instance duy nhất
2. **Đảm bảo tính nhất quán**: Dữ liệu không bị conflict
3. **Global access**: Truy cập dễ dàng từ mọi nơi
4. **Lazy initialization**: Chỉ tạo khi cần

### ❌ Nhược điểm
1. Khó test (tight coupling)
2. Có thể vi phạm Single Responsibility Principle
3. Trong môi trường multi-thread cần cẩn thận

### 🔍 Trong dự án này
**File**: `src/lib/patterns/singleton/BakeryShop.ts`

**Lý do sử dụng**:
- Cần một điểm quản lý duy nhất cho toàn bộ cửa hàng
- Quản lý kết nối database (PrismaClient)
- Đảm bảo các thao tác CRUD nhất quán
- Tránh tạo nhiều kết nối database không cần thiết

**Các chức năng**:
- `getAllCakes()` - Lấy danh sách bánh
- `getAllToppings()` - Lấy danh sách toppings
- `createOrder()` - Tạo đơn hàng
- `getAllOrders()` - Lấy danh sách đơn hàng
- `getOrderById()` - Lấy chi tiết đơn hàng

---

## 2. DECORATOR PATTERN 🎨

### 📖 Khái niệm
Decorator là một Structural Design Pattern cho phép thêm behavior mới vào object một cách động mà không thay đổi cấu trúc của object đó.

### 🎯 Mục đích
- Thêm chức năng động cho object
- Thay thế cho kế thừa (inheritance)
- Tuân thủ Open/Closed Principle

### 📐 Cấu trúc
```
        ┌──────────────┐
        │    ICake     │ (Interface)
        ├──────────────┤
        │ + getName()  │
        │ + getPrice() │
        └──────────────┘
               △
               │
       ┌───────┴───────┐
       │               │
┌──────────────┐ ┌─────────────────┐
│  BasicCake   │ │ CakeDecorator   │ (Abstract)
├──────────────┤ ├─────────────────┤
│ - name       │ │ # cake: ICake   │
│ - price      │ ├─────────────────┤
└──────────────┘ │ + getName()     │
                 │ + getPrice()    │
                 └─────────────────┘
                        △
                        │
          ┌─────────────┼─────────────┐
          │             │             │
 ┌────────────────┐ ┌──────────┐ ┌──────────┐
 │ Chocolate      │ │  Cream   │ │  Fruit   │
 │ Decorator      │ │Decorator │ │Decorator │
 └────────────────┘ └──────────┘ └──────────┘
```

### 💻 Code Implementation

```typescript
// ① Component Interface
export interface ICake {
  getName(): string;
  getPrice(): number;
}

// ② Concrete Component
export class BasicCake implements ICake {
  constructor(private name: string, private basePrice: number) {}
  
  getName(): string { return this.name; }
  getPrice(): number { return this.basePrice; }
}

// ③ Decorator Base Class
export abstract class CakeDecorator implements ICake {
  constructor(protected cake: ICake) {}
  
  getName(): string { return this.cake.getName(); }
  getPrice(): number { return this.cake.getPrice(); }
}

// ④ Concrete Decorators
export class ChocolateDecorator extends CakeDecorator {
  constructor(cake: ICake, private price: number = 20000) {
    super(cake);
  }
  
  getName(): string {
    return this.cake.getName() + ' + Socola';
  }
  
  getPrice(): number {
    return this.cake.getPrice() + this.price;
  }
}

export class CreamDecorator extends CakeDecorator {
  constructor(cake: ICake, private price: number = 15000) {
    super(cake);
  }
  
  getName(): string {
    return this.cake.getName() + ' + Kem';
  }
  
  getPrice(): number {
    return this.cake.getPrice() + this.price;
  }
}

// ⑤ Sử dụng
let cake: ICake = new BasicCake('Bánh Socola', 100000);
console.log(cake.getName(), cake.getPrice()); // "Bánh Socola" 100000

cake = new ChocolateDecorator(cake, 20000);
console.log(cake.getName(), cake.getPrice()); // "Bánh Socola + Socola" 120000

cake = new CreamDecorator(cake, 15000);
console.log(cake.getName(), cake.getPrice()); // "Bánh Socola + Socola + Kem" 135000
```

### ✅ Ưu điểm
1. **Linh hoạt**: Thêm/bớt behavior động
2. **Single Responsibility**: Mỗi decorator có một nhiệm vụ
3. **Kết hợp tự do**: Có thể stack nhiều decorators
4. **Open/Closed**: Mở rộng không cần sửa code cũ

### ❌ Nhược điểm
1. Có thể tạo nhiều class nhỏ
2. Khó debug khi stack nhiều decorators
3. Order của decorators có thể quan trọng

### 🔍 Trong dự án này
**File**: `src/lib/patterns/decorator/CakeDecorator.ts`

**Lý do sử dụng**:
- Khách hàng muốn tùy chỉnh bánh với nhiều toppings
- Mỗi topping thêm giá tiền khác nhau
- Có thể thêm nhiều toppings theo ý muốn
- Dễ thêm loại topping mới

**Các Decorators**:
- `ChocolateDecorator` - Thêm socola (+20,000đ)
- `CreamDecorator` - Thêm kem (+15,000đ)
- `FruitDecorator` - Thêm trái cây (+30,000đ)
- `NutDecorator` - Thêm hạt (+25,000đ)
- `CreamCheeseDecorator` - Thêm phô mai kem (+40,000đ)

**Ví dụ thực tế**:
```typescript
// Bánh cơ bản: 150,000đ
let order = new BasicCake('Bánh Kem Dâu', 150000);

// Thêm socola: +20,000đ = 170,000đ
order = new ChocolateDecorator(order, 20000);

// Thêm dâu tây: +30,000đ = 200,000đ
order = new FruitDecorator(order, 'Dâu Tây', 30000);

// Thêm kem: +15,000đ = 215,000đ
order = new CreamDecorator(order, 15000);

console.log(order.getName());  
// "Bánh Kem Dâu + Socola + Dâu Tây + Kem"
console.log(order.getPrice()); 
// 215000
```

---

## 3. STRATEGY PATTERN 💳

### 📖 Khái niệm
Strategy là một Behavioral Design Pattern định nghĩa một họ các algorithms, đóng gói từng algorithm và làm chúng có thể thay thế lẫn nhau.

### 🎯 Mục đích
- Định nghĩa nhiều thuật toán có thể thay thế
- Tách biệt logic xử lý
- Chọn algorithm động tại runtime

### 📐 Cấu trúc
```
┌─────────────────────────┐
│  IPaymentStrategy       │ (Interface)
├─────────────────────────┤
│ + pay()                 │
│ + getName()             │
└─────────────────────────┘
           △
           │
     ┌─────┼─────┬─────┬─────┐
     │     │     │     │     │
┌─────────┐│     │     │     │
│  Cash   ││     │     │     │
│Payment  ││     │     │     │
└─────────┘│     │     │     │
      ┌────────┐ │     │     │
      │ Card   │ │     │     │
      │Payment │ │     │     │
      └────────┘ │     │     │
           ┌──────────┐│     │
           │ EWallet  ││     │
           │ Payment  ││     │
           └──────────┘│     │
                 ┌───────────┐
                 │   Bank    │
                 │ Transfer  │
                 └───────────┘

┌─────────────────────────┐
│  PaymentContext         │
├─────────────────────────┤
│ - strategy: IPayment    │
├─────────────────────────┤
│ + setStrategy()         │
│ + executePayment()      │
└─────────────────────────┘
```

### 💻 Code Implementation

```typescript
// ① Strategy Interface
export interface IPaymentStrategy {
  pay(amount: number, orderInfo: PaymentInfo): Promise<PaymentResult>;
  getName(): string;
}

// ② Concrete Strategies
export class CashPaymentStrategy implements IPaymentStrategy {
  getName(): string {
    return 'Tiền Mặt';
  }
  
  async pay(amount: number, orderInfo: PaymentInfo): Promise<PaymentResult> {
    console.log(`💵 Processing cash payment: ${amount} VNĐ`);
    return {
      success: true,
      message: `Thanh toán ${amount} VNĐ bằng tiền mặt`,
      transactionId: `CASH-${Date.now()}`,
      timestamp: new Date(),
    };
  }
}

export class CreditCardPaymentStrategy implements IPaymentStrategy {
  getName(): string {
    return 'Thẻ Tín Dụng';
  }
  
  async pay(amount: number, orderInfo: PaymentInfo): Promise<PaymentResult> {
    console.log(`💳 Processing card payment: ${amount} VNĐ`);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      success: true,
      message: `Thanh toán ${amount} VNĐ qua thẻ thành công`,
      transactionId: `CARD-${Date.now()}`,
      timestamp: new Date(),
    };
  }
}

export class EWalletPaymentStrategy implements IPaymentStrategy {
  constructor(private walletType: 'momo' | 'zalopay') {}
  
  getName(): string {
    return this.walletType === 'momo' ? 'MoMo' : 'ZaloPay';
  }
  
  async pay(amount: number, orderInfo: PaymentInfo): Promise<PaymentResult> {
    console.log(`📱 Processing ${this.walletType} payment: ${amount} VNĐ`);
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
      success: true,
      message: `Thanh toán ${amount} VNĐ qua ${this.getName()}`,
      transactionId: `${this.walletType.toUpperCase()}-${Date.now()}`,
      timestamp: new Date(),
    };
  }
}

// ③ Context Class
export class PaymentContext {
  constructor(private strategy: IPaymentStrategy) {}
  
  setStrategy(strategy: IPaymentStrategy): void {
    this.strategy = strategy;
  }
  
  async executePayment(amount: number, orderInfo: PaymentInfo): Promise<PaymentResult> {
    console.log(`💳 Payment method: ${this.strategy.getName()}`);
    return await this.strategy.pay(amount, orderInfo);
  }
}

// ④ Sử dụng
const payment = new PaymentContext(new CashPaymentStrategy());
await payment.executePayment(200000, orderInfo);
// Output: "💵 Processing cash payment: 200000 VNĐ"

// Đổi strategy động
payment.setStrategy(new CreditCardPaymentStrategy());
await payment.executePayment(200000, orderInfo);
// Output: "💳 Processing card payment: 200000 VNĐ"

payment.setStrategy(new EWalletPaymentStrategy('momo'));
await payment.executePayment(200000, orderInfo);
// Output: "📱 Processing momo payment: 200000 VNĐ"
```

### ✅ Ưu điểm
1. **Open/Closed Principle**: Thêm strategy mới dễ dàng
2. **Runtime switching**: Đổi algorithm khi chạy
3. **Tách biệt logic**: Mỗi strategy độc lập
4. **Dễ test**: Test từng strategy riêng

### ❌ Nhược điểm
1. Tăng số lượng class
2. Client phải biết sự khác biệt giữa các strategies
3. Overkill cho ít strategies

### 🔍 Trong dự án này
**File**: `src/lib/patterns/strategy/PaymentStrategy.ts`

**Lý do sử dụng**:
- Hỗ trợ nhiều phương thức thanh toán
- Mỗi phương thức có logic xử lý riêng
- Dễ thêm phương thức mới (VNPay, Paypal, ...)
- Khách hàng chọn phương thức khi checkout

**Các Strategies**:
1. `CashPaymentStrategy` - Thanh toán tiền mặt khi nhận hàng
2. `CreditCardPaymentStrategy` - Thanh toán bằng thẻ Visa/Mastercard
3. `EWalletPaymentStrategy` - Ví điện tử (MoMo, ZaloPay)
4. `BankTransferPaymentStrategy` - Chuyển khoản ngân hàng

**Flow hoạt động**:
```
1. User chọn phương thức thanh toán trên UI
2. Frontend gửi payment method đến API
3. API tạo strategy tương ứng:
   createPaymentStrategy(paymentMethod)
4. PaymentContext execute strategy:
   context.executePayment(amount, orderInfo)
5. Strategy xử lý thanh toán và trả về kết quả
6. Cập nhật trạng thái đơn hàng
```

---

## 4. ỨNG DỤNG TRONG DỰ ÁN 🚀

### Luồng hoạt động tổng thể

```
┌─────────────────────────────────────────────────────────────┐
│                    USER JOURNEY                             │
└─────────────────────────────────────────────────────────────┘

1. Xem Menu
   └─> BakeryShop.getInstance().getAllCakes() [SINGLETON]

2. Chọn bánh + Thêm toppings
   └─> BasicCake → ChocolateDecorator → CreamDecorator [DECORATOR]

3. Thêm vào giỏ hàng
   └─> localStorage (Client-side)

4. Checkout - Chọn payment method
   └─> PaymentContext + Strategy [STRATEGY]

5. Tạo đơn hàng
   └─> BakeryShop.getInstance().createOrder() [SINGLETON]

6. Xử lý thanh toán
   └─> strategy.pay() [STRATEGY]

7. Xem đơn hàng
   └─> BakeryShop.getInstance().getOrderById() [SINGLETON]
```

### Tích hợp 3 patterns

```typescript
// SINGLETON - Quản lý cửa hàng
const shop = BakeryShop.getInstance();

// DECORATOR - Tạo bánh với toppings
let cake = new BasicCake('Bánh Socola', 150000);
cake = new ChocolateDecorator(cake, 20000);
cake = new CreamDecorator(cake, 15000);

// Tính tổng tiền
const total = cake.getPrice(); // 185,000đ

// STRATEGY - Thanh toán
const paymentStrategy = createPaymentStrategy('momo');
const paymentContext = new PaymentContext(paymentStrategy);

// SINGLETON - Tạo đơn hàng
const order = await shop.createOrder({
  customerName: 'Nguyễn Văn A',
  totalAmount: total,
  paymentMethod: 'momo',
  items: [...]
});

// STRATEGY - Xử lý thanh toán
const result = await paymentContext.executePayment(total, orderInfo);

// SINGLETON - Cập nhật trạng thái
if (result.success) {
  await shop.updatePaymentStatus(order.id, 'completed');
}
```

### Điểm mạnh của việc kết hợp

1. **Singleton** quản lý state toàn cục → Nhất quán
2. **Decorator** linh hoạt tùy chỉnh → User experience tốt
3. **Strategy** dễ mở rộng payment → Business scalable

### Tính thực tế

✅ **Singleton**: Mọi e-commerce đều có cart/shop manager  
✅ **Decorator**: Pizza, burger, coffee customization  
✅ **Strategy**: Payment gateways (Stripe, PayPal, ...)

---

## 📊 SO SÁNH 3 PATTERNS

| Pattern   | Type        | Mục đích chính           | Khi nào dùng                    |
|-----------|-------------|--------------------------|----------------------------------|
| Singleton | Creational  | Đảm bảo 1 instance       | Global state, database manager   |
| Decorator | Structural  | Thêm behavior động       | Customization, add-ons           |
| Strategy  | Behavioral  | Đổi algorithm runtime    | Multiple ways to do something    |

---

## 🎓 KẾT LUẬN

Dự án này đã áp dụng thành công 3 design patterns quan trọng:

1. **Singleton** → Quản lý cửa hàng tập trung
2. **Decorator** → Tùy chỉnh bánh linh hoạt  
3. **Strategy** → Thanh toán đa dạng

Tất cả đều được implement đúng nguyên lý, dễ mở rộng, và phù hợp với bài toán thực tế.

---

**Made with ❤️ for Design Patterns Course**
