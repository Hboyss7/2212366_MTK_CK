import { NextRequest, NextResponse } from 'next/server';
import { bakeryShop } from '@/lib/patterns/singleton/BakeryShop';

/**
 * API: GET /api/cakes
 * Lấy danh sách tất cả bánh
 */
export async function GET() {
    try {
        const cakes = await bakeryShop.getAllCakes();

        return NextResponse.json({
            success: true,
            data: cakes,
        });
    } catch (error) {
        console.error('Error fetching cakes:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to fetch cakes',
            },
            { status: 500 }
        );
    }
}
