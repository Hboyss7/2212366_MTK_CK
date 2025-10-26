/**
 * STRATEGY PATTERN
 * 
 * Mẫu thiết kế Strategy định nghĩa một họ các thuật toán,
 * đóng gói từng thuật toán và làm chúng có thể thay thế lẫn nhau.
 * 
 * Trong dự án này, Strategy được dùng cho:
 * - Các phương thức thanh toán khác nhau
 * - Mỗi phương thức có logic xử lý riêng
 * - Dễ dàng thêm phương thức mới mà không ảnh hưởng code cũ
 */

/**
 * Interface Strategy cho tất cả payment methods
 */
export interface IPaymentStrategy {
    pay(amount: number, orderInfo: PaymentInfo): Promise<PaymentResult>;
    getName(): string;
    getDescription(): string;
    getIcon(): string;
}

/**
 * Thông tin thanh toán
 */
export interface PaymentInfo {
    orderId?: number;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    items: Array<{
        name: string;
        quantity: number;
        price: number;
    }>;
}

/**
 * Kết quả thanh toán
 */
export interface PaymentResult {
    success: boolean;
    message: string;
    transactionId?: string;
    timestamp: Date;
}

/**
 * Concrete Strategy 1: Thanh toán tiền mặt
 */
export class CashPaymentStrategy implements IPaymentStrategy {
    getName(): string {
        return 'Tiền Mặt';
    }

    getDescription(): string {
        return 'Thanh toán bằng tiền mặt khi nhận hàng';
    }

    getIcon(): string {
        return '💵';
    }

    async pay(amount: number, orderInfo: PaymentInfo): Promise<PaymentResult> {
        // Simulate cash payment processing
        console.log(`💵 Processing cash payment of ${amount} VNĐ...`);

        return {
            success: true,
            message: `Đơn hàng sẽ được thanh toán ${amount.toLocaleString('vi-VN')} VNĐ bằng tiền mặt khi nhận hàng`,
            transactionId: `CASH-${Date.now()}`,
            timestamp: new Date(),
        };
    }
}

/**
 * Concrete Strategy 2: Thanh toán thẻ tín dụng
 */
export class CreditCardPaymentStrategy implements IPaymentStrategy {
    getName(): string {
        return 'Thẻ Tín Dụng';
    }

    getDescription(): string {
        return 'Thanh toán bằng thẻ Visa, Mastercard, JCB';
    }

    getIcon(): string {
        return '💳';
    }

    async pay(amount: number, orderInfo: PaymentInfo): Promise<PaymentResult> {
        // Simulate credit card payment processing
        console.log(`💳 Processing credit card payment of ${amount} VNĐ...`);

        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        return {
            success: true,
            message: `Thanh toán ${amount.toLocaleString('vi-VN')} VNĐ qua thẻ tín dụng thành công`,
            transactionId: `CARD-${Date.now()}`,
            timestamp: new Date(),
        };
    }
}

/**
 * Concrete Strategy 3: Ví điện tử (Momo, ZaloPay)
 */
export class EWalletPaymentStrategy implements IPaymentStrategy {
    constructor(private walletType: 'momo' | 'zalopay' = 'momo') { }

    getName(): string {
        return this.walletType === 'momo' ? 'Ví MoMo' : 'ZaloPay';
    }

    getDescription(): string {
        return `Thanh toán qua ví điện tử ${this.walletType === 'momo' ? 'MoMo' : 'ZaloPay'}`;
    }

    getIcon(): string {
        return '📱';
    }

    async pay(amount: number, orderInfo: PaymentInfo): Promise<PaymentResult> {
        console.log(`📱 Processing ${this.walletType} payment of ${amount} VNĐ...`);

        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        return {
            success: true,
            message: `Thanh toán ${amount.toLocaleString('vi-VN')} VNĐ qua ${this.getName()} thành công`,
            transactionId: `${this.walletType.toUpperCase()}-${Date.now()}`,
            timestamp: new Date(),
        };
    }
}

/**
 * Concrete Strategy 4: Chuyển khoản ngân hàng
 */
export class BankTransferPaymentStrategy implements IPaymentStrategy {
    getName(): string {
        return 'Chuyển Khoản';
    }

    getDescription(): string {
        return 'Chuyển khoản ngân hàng qua QR Code hoặc số tài khoản';
    }

    getIcon(): string {
        return '🏦';
    }

    async pay(amount: number, orderInfo: PaymentInfo): Promise<PaymentResult> {
        console.log(`🏦 Processing bank transfer of ${amount} VNĐ...`);

        const bankInfo = {
            bankName: 'Vietcombank',
            accountNumber: '1234567890',
            accountName: 'BAKERY SHOP',
            content: `DH${orderInfo.orderId || Date.now()}`,
        };

        return {
            success: true,
            message: `Vui lòng chuyển khoản ${amount.toLocaleString('vi-VN')} VNĐ đến:\n` +
                `Ngân hàng: ${bankInfo.bankName}\n` +
                `STK: ${bankInfo.accountNumber}\n` +
                `Chủ TK: ${bankInfo.accountName}\n` +
                `Nội dung: ${bankInfo.content}`,
            transactionId: `BANK-${Date.now()}`,
            timestamp: new Date(),
        };
    }
}

/**
 * Context class - Quản lý payment strategy
 */
export class PaymentContext {
    private strategy: IPaymentStrategy;

    constructor(strategy: IPaymentStrategy) {
        this.strategy = strategy;
    }

    /**
     * Đổi strategy động
     */
    setStrategy(strategy: IPaymentStrategy): void {
        this.strategy = strategy;
        console.log(`💡 Payment method changed to: ${strategy.getName()}`);
    }

    /**
     * Thực hiện thanh toán
     */
    async executePayment(
        amount: number,
        orderInfo: PaymentInfo
    ): Promise<PaymentResult> {
        console.log(`\n🛒 Processing order for ${orderInfo.customerName}`);
        console.log(`💰 Total amount: ${amount.toLocaleString('vi-VN')} VNĐ`);
        console.log(`💳 Payment method: ${this.strategy.getName()}\n`);

        return await this.strategy.pay(amount, orderInfo);
    }

    /**
     * Lấy thông tin strategy hiện tại
     */
    getCurrentStrategy(): IPaymentStrategy {
        return this.strategy;
    }
}

/**
 * Factory function để tạo payment strategy theo type
 */
export function createPaymentStrategy(type: string): IPaymentStrategy {
    switch (type.toLowerCase()) {
        case 'cash':
            return new CashPaymentStrategy();
        case 'credit_card':
        case 'card':
            return new CreditCardPaymentStrategy();
        case 'momo':
            return new EWalletPaymentStrategy('momo');
        case 'zalopay':
            return new EWalletPaymentStrategy('zalopay');
        case 'bank_transfer':
        case 'bank':
            return new BankTransferPaymentStrategy();
        default:
            return new CashPaymentStrategy();
    }
}

/**
 * Danh sách tất cả payment methods có sẵn
 */
export const availablePaymentMethods = [
    {
        type: 'cash',
        name: 'Tiền Mặt',
        description: 'Thanh toán khi nhận hàng',
        icon: '💵',
    },
    {
        type: 'credit_card',
        name: 'Thẻ Tín Dụng',
        description: 'Visa, Mastercard, JCB',
        icon: '💳',
    },
    {
        type: 'momo',
        name: 'Ví MoMo',
        description: 'Thanh toán qua MoMo',
        icon: '📱',
    },
    {
        type: 'zalopay',
        name: 'ZaloPay',
        description: 'Thanh toán qua ZaloPay',
        icon: '📱',
    },
    {
        type: 'bank_transfer',
        name: 'Chuyển Khoản',
        description: 'Chuyển khoản ngân hàng',
        icon: '🏦',
    },
];
