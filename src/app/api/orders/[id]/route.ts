import { NextRequest, NextResponse } from 'next/server';
import { bakeryShop } from '@/lib/patterns/singleton/BakeryShop';

/**
 * API: GET /api/orders/[id]
 * Lấy thông tin chi tiết một đơn hàng
 */
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const id = parseInt(params.id);

        if (isNaN(id)) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Invalid order ID',
                },
                { status: 400 }
            );
        }

        const order = await bakeryShop.getOrderById(id);

        if (!order) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Order not found',
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: order,
        });
    } catch (error) {
        console.error('Error fetching order:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to fetch order',
            },
            { status: 500 }
        );
    }
}
