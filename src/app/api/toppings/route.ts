import { NextRequest, NextResponse } from 'next/server';
import { bakeryShop } from '@/lib/patterns/singleton/BakeryShop';

/**
 * API: GET /api/toppings
 * Lấy danh sách tất cả toppings
 */
export async function GET() {
    try {
        const toppings = await bakeryShop.getAllToppings();

        return NextResponse.json({
            success: true,
            data: toppings,
        });
    } catch (error) {
        console.error('Error fetching toppings:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to fetch toppings',
            },
            { status: 500 }
        );
    }
}
