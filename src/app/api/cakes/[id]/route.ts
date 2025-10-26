import { NextRequest, NextResponse } from 'next/server';
import { bakeryShop } from '@/lib/patterns/singleton/BakeryShop';

/**
 * API: GET /api/cakes/[id]
 * Lấy thông tin chi tiết một bánh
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
                    error: 'Invalid cake ID',
                },
                { status: 400 }
            );
        }

        const cake = await bakeryShop.getCakeById(id);

        if (!cake) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Cake not found',
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: cake,
        });
    } catch (error) {
        console.error('Error fetching cake:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to fetch cake',
            },
            { status: 500 }
        );
    }
}
