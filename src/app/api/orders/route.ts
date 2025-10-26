import { NextRequest, NextResponse } from 'next/server';
import { bakeryShop } from '@/lib/patterns/singleton/BakeryShop';
import { createPaymentStrategy, PaymentContext } from '@/lib/patterns/strategy/PaymentStrategy';

/**
 * API: POST /api/orders
 * Tạo đơn hàng mới và xử lý thanh toán
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const {
            customerName,
            customerEmail,
            customerPhone,
            paymentMethod,
            notes,
            items,
        } = body;

        // Validate required fields
        if (!customerName || !customerEmail || !customerPhone || !paymentMethod || !items || items.length === 0) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Missing required fields',
                },
                { status: 400 }
            );
        }

        // Calculate total amount
        let totalAmount = 0;
        const orderItems = [];

        for (const item of items) {
            const cake = await bakeryShop.getCakeById(item.cakeId);
            if (!cake) {
                return NextResponse.json(
                    {
                        success: false,
                        error: `Cake with ID ${item.cakeId} not found`,
                    },
                    { status: 404 }
                );
            }

            let itemTotal = cake.basePrice * item.quantity;
            const toppings = [];

            if (item.toppings && item.toppings.length > 0) {
                for (const toppingId of item.toppings) {
                    const topping = await bakeryShop.getDatabase().topping.findUnique({
                        where: { id: toppingId },
                    });

                    if (topping) {
                        itemTotal += topping.price * item.quantity;
                        toppings.push({
                            toppingId: topping.id,
                            price: topping.price,
                        });
                    }
                }
            }

            totalAmount += itemTotal;

            orderItems.push({
                cakeId: cake.id,
                quantity: item.quantity,
                cakePrice: cake.basePrice,
                toppings,
            });
        }

        // Create order using Singleton
        const order = await bakeryShop.createOrder({
            customerName,
            customerEmail,
            customerPhone,
            totalAmount,
            paymentMethod,
            notes,
            items: orderItems,
        });

        // Process payment using Strategy Pattern
        const paymentStrategy = createPaymentStrategy(paymentMethod);
        const paymentContext = new PaymentContext(paymentStrategy);

        const paymentResult = await paymentContext.executePayment(totalAmount, {
            orderId: order.id,
            customerName,
            customerEmail,
            customerPhone,
            items: order.items.map((item) => ({
                name: item.cake.name,
                quantity: item.quantity,
                price: item.cakePrice,
            })),
        });

        // Update payment status
        if (paymentResult.success) {
            await bakeryShop.updatePaymentStatus(order.id, 'completed');
        }

        return NextResponse.json({
            success: true,
            data: {
                order,
                payment: paymentResult,
            },
        });
    } catch (error) {
        console.error('Error creating order:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to create order',
            },
            { status: 500 }
        );
    }
}

/**
 * API: GET /api/orders
 * Lấy danh sách tất cả đơn hàng
 */
export async function GET() {
    try {
        const orders = await bakeryShop.getAllOrders();

        return NextResponse.json({
            success: true,
            data: orders,
        });
    } catch (error) {
        console.error('Error fetching orders:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to fetch orders',
            },
            { status: 500 }
        );
    }
}
