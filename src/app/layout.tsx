import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'BakeryHboy Shop - Cửa hàng bánh ngọt',
    description: 'Dự án mẫu thiết kế được làm bởi Hboy - Áp dụng Singleton, Decorator, Strategy',
}; export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="vi">
            <body className="bg-light min-h-screen">
                <nav className="bg-primary text-white shadow-lg">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <a href="/" className="text-2xl font-bold flex items-center gap-2">
                                🧁 BakeryHboy Shop
                            </a>
                            <div className="flex gap-6">
                                <a href="/" className="hover:text-secondary transition">
                                    Trang chủ
                                </a>
                                <a href="/menu" className="hover:text-secondary transition">
                                    Menu
                                </a>
                                <a href="/cart" className="hover:text-secondary transition">
                                    Giỏ hàng
                                </a>
                                <a href="/orders" className="hover:text-secondary transition">
                                    Đơn hàng
                                </a>
                            </div>
                        </div>
                    </div>
                </nav>
                <main>{children}</main>
                <footer className="bg-dark text-white mt-auto py-8">
                    <div className="container mx-auto px-4 text-center">
                        <p className="mb-2">🧁 BakeryHboy Shop</p>
                        <p className="text-sm text-gray-400">
                            Dự án mẫu thiết kế được làm bởi Hboy
                        </p>
                        <p className="text-sm text-gray-400 mt-1">
                            Áp dụng: Singleton Pattern | Decorator Pattern | Strategy Pattern
                        </p>
                    </div>
                </footer>
            </body>
        </html>
    );
}
