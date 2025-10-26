import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // Seed Cakes
    const cakes = await Promise.all([
        prisma.cake.create({
            data: {
                name: 'Bánh Kem Dâu',
                description: 'Bánh kem tươi với dâu tây tươi ngon',
                basePrice: 150000,
                image: '🍓',
                category: 'cream',
            },
        }),
        prisma.cake.create({
            data: {
                name: 'Bánh Socola',
                description: 'Bánh socola đen Bỉ thơm ngon',
                basePrice: 180000,
                image: '🍫',
                category: 'chocolate',
            },
        }),
        prisma.cake.create({
            data: {
                name: 'Bánh Tiramisu',
                description: 'Bánh Tiramisu Ý truyền thống',
                basePrice: 200000,
                image: '☕',
                category: 'coffee',
            },
        }),
        prisma.cake.create({
            data: {
                name: 'Bánh Red Velvet',
                description: 'Bánh nhung đỏ với kem cheese',
                basePrice: 220000,
                image: '❤️',
                category: 'special',
            },
        }),
        prisma.cake.create({
            data: {
                name: 'Bánh Trà Xanh',
                description: 'Bánh matcha Nhật Bản',
                basePrice: 190000,
                image: '🍵',
                category: 'matcha',
            },
        }),
        prisma.cake.create({
            data: {
                name: 'Bánh Chanh Leo',
                description: 'Bánh chanh leo chua ngọt',
                basePrice: 170000,
                image: '🍋',
                category: 'fruit',
            },
        }),
    ]);

    console.log('✅ Created cakes:', cakes.length);

    // Seed Toppings (Decorator Pattern)
    const toppings = await Promise.all([
        prisma.topping.create({
            data: {
                name: 'Socola Chip',
                description: 'Socola chip Bỉ cao cấp',
                price: 20000,
                type: 'chocolate',
            },
        }),
        prisma.topping.create({
            data: {
                name: 'Kem Tươi',
                description: 'Kem tươi whipping cream',
                price: 15000,
                type: 'cream',
            },
        }),
        prisma.topping.create({
            data: {
                name: 'Dâu Tây',
                description: 'Dâu tây Đà Lạt tươi',
                price: 30000,
                type: 'fruit',
            },
        }),
        prisma.topping.create({
            data: {
                name: 'Hạnh Nhân',
                description: 'Hạnh nhân Mỹ rang giòn',
                price: 25000,
                type: 'nut',
            },
        }),
        prisma.topping.create({
            data: {
                name: 'Cherry',
                description: 'Cherry đỏ nhập khẩu',
                price: 35000,
                type: 'fruit',
            },
        }),
        prisma.topping.create({
            data: {
                name: 'Phô Mai Kem',
                description: 'Cream cheese Philadelphia',
                price: 40000,
                type: 'cream',
            },
        }),
        prisma.topping.create({
            data: {
                name: 'Hạt Dẻ',
                description: 'Hạt dẻ cười rang muối',
                price: 22000,
                type: 'nut',
            },
        }),
        prisma.topping.create({
            data: {
                name: 'Xoài',
                description: 'Xoài cát Hòa Lộc',
                price: 28000,
                type: 'fruit',
            },
        }),
    ]);

    console.log('✅ Created toppings:', toppings.length);

    console.log('🎉 Seeding completed successfully!');
}

main()
    .catch((e) => {
        console.error('❌ Error seeding database:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
