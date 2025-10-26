/**
 * SINGLETON PATTERN
 * 
 * Mẫu thiết kế Singleton đảm bảo một class chỉ có duy nhất một instance
 * và cung cấp một điểm truy cập toàn cục đến instance đó.
 * 
 * Trong dự án này, BakeryShop được implement như Singleton để:
 * - Quản lý toàn bộ cửa hàng từ một điểm duy nhất
 * - Đảm bảo tính nhất quán của dữ liệu
 * - Tiết kiệm tài nguyên hệ thống
 */

import { PrismaClient } from '@prisma/client';

export class BakeryShop {
    private static instance: BakeryShop;
    private prisma: PrismaClient;

    /**
     * Constructor private để ngăn việc tạo instance từ bên ngoài
     */
    private constructor() {
        this.prisma = new PrismaClient();
        console.log('🏪 BakeryShop instance created (Singleton Pattern)');
    }

    /**
     * Phương thức static để lấy instance duy nhất của BakeryShop
     * Nếu instance chưa tồn tại, tạo mới
     * Nếu đã tồn tại, trả về instance hiện tại
     */
    public static getInstance(): BakeryShop {
        if (!BakeryShop.instance) {
            BakeryShop.instance = new BakeryShop();
        }
        return BakeryShop.instance;
    }

    /**
     * Lấy Prisma client để thao tác với database
     */
    public getDatabase() {
        return this.prisma;
    }

    /**
     * Lấy tất cả bánh trong cửa hàng
     */
    public async getAllCakes() {
        return await this.prisma.cake.findMany({
            orderBy: {
                name: 'asc',
            },
        });
    }

    /**
     * Lấy thông tin một bánh theo ID
     */
    public async getCakeById(id: number) {
        return await this.prisma.cake.findUnique({
            where: { id },
        });
    }

    /**
     * Lấy tất cả toppings có sẵn
     */
    public async getAllToppings() {
        return await this.prisma.topping.findMany({
            orderBy: {
                name: 'asc',
            },
        });
    }

    /**
     * Tạo đơn hàng mới
     */
    public async createOrder(orderData: {
        customerName: string;
        customerEmail: string;
        customerPhone: string;
        totalAmount: number;
        paymentMethod: string;
        notes?: string;
        items: Array<{
            cakeId: number;
            quantity: number;
            cakePrice: number;
            toppings: Array<{
                toppingId: number;
                price: number;
            }>;
        }>;
    }) {
        return await this.prisma.order.create({
            data: {
                customerName: orderData.customerName,
                customerEmail: orderData.customerEmail,
                customerPhone: orderData.customerPhone,
                totalAmount: orderData.totalAmount,
                paymentMethod: orderData.paymentMethod,
                notes: orderData.notes,
                items: {
                    create: orderData.items.map((item) => ({
                        cakeId: item.cakeId,
                        quantity: item.quantity,
                        cakePrice: item.cakePrice,
                        toppings: {
                            create: item.toppings.map((topping) => ({
                                toppingId: topping.toppingId,
                                price: topping.price,
                            })),
                        },
                    })),
                },
            },
            include: {
                items: {
                    include: {
                        cake: true,
                        toppings: {
                            include: {
                                topping: true,
                            },
                        },
                    },
                },
            },
        });
    }

    /**
     * Lấy danh sách đơn hàng
     */
    public async getAllOrders() {
        return await this.prisma.order.findMany({
            include: {
                items: {
                    include: {
                        cake: true,
                        toppings: {
                            include: {
                                topping: true,
                            },
                        },
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    /**
     * Lấy chi tiết đơn hàng theo ID
     */
    public async getOrderById(id: number) {
        return await this.prisma.order.findUnique({
            where: { id },
            include: {
                items: {
                    include: {
                        cake: true,
                        toppings: {
                            include: {
                                topping: true,
                            },
                        },
                    },
                },
            },
        });
    }

    /**
     * Cập nhật trạng thái thanh toán
     */
    public async updatePaymentStatus(orderId: number, status: string) {
        return await this.prisma.order.update({
            where: { id: orderId },
            data: { paymentStatus: status },
        });
    }

    /**
     * Disconnect database khi không sử dụng
     */
    public async disconnect() {
        await this.prisma.$disconnect();
    }
}

// Export instance duy nhất
export const bakeryShop = BakeryShop.getInstance();
