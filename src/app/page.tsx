export default function HomePage() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-primary to-accent text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-4">🧁 Chào mừng đến BakeryHboy Shop</h1>
                    <p className="text-xl mb-8">
                        Bánh ngọt thơm ngon, tươi mới mỗi ngày
                    </p>
                    <a
                        href="/menu"
                        className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-secondary hover:text-white transition inline-block"
                    >
                        Xem Menu Ngay
                    </a>
                </div>
            </section>

            {/* Design Patterns Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12 text-dark">
                        🎯 Design Patterns Được Áp Dụng
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Singleton */}
                        <div className="bg-light p-6 rounded-lg shadow-md hover:shadow-xl transition">
                            <div className="text-4xl mb-4">🏪</div>
                            <h3 className="text-xl font-bold mb-3 text-primary">
                                Singleton Pattern
                            </h3>
                            <p className="text-gray-600 mb-4">
                                Quản lý cửa hàng với một instance duy nhất, đảm bảo tính nhất quán của dữ liệu và tiết kiệm tài nguyên.
                            </p>
                            <div className="bg-gray-100 p-3 rounded text-sm font-mono">
                                BakeryShop.getInstance()
                            </div>
                        </div>

                        {/* Decorator */}
                        <div className="bg-light p-6 rounded-lg shadow-md hover:shadow-xl transition">
                            <div className="text-4xl mb-4">🎨</div>
                            <h3 className="text-xl font-bold mb-3 text-primary">
                                Decorator Pattern
                            </h3>
                            <p className="text-gray-600 mb-4">
                                Thêm toppings linh hoạt cho bánh. Mỗi topping là một decorator tự động tính giá.
                            </p>
                            <div className="bg-gray-100 p-3 rounded text-sm font-mono">
                                ChocolateDecorator(cake)
                            </div>
                        </div>

                        {/* Strategy */}
                        <div className="bg-light p-6 rounded-lg shadow-md hover:shadow-xl transition">
                            <div className="text-4xl mb-4">💳</div>
                            <h3 className="text-xl font-bold mb-3 text-primary">
                                Strategy Pattern
                            </h3>
                            <p className="text-gray-600 mb-4">
                                Nhiều phương thức thanh toán: Tiền mặt, Thẻ, Ví điện tử, Chuyển khoản. Dễ dàng mở rộng.
                            </p>
                            <div className="bg-gray-100 p-3 rounded text-sm font-mono">
                                PaymentStrategy.pay()
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-gradient-to-b from-secondary/20 to-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12 text-dark">
                        ✨ Tính năng nổi bật
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="text-center p-6">
                            <div className="text-5xl mb-4">🍰</div>
                            <h3 className="font-bold mb-2">Đa dạng loại bánh</h3>
                            <p className="text-gray-600 text-sm">
                                Hơn 6 loại bánh ngon khác nhau
                            </p>
                        </div>
                        <div className="text-center p-6">
                            <div className="text-5xl mb-4">🎨</div>
                            <h3 className="font-bold mb-2">Tùy chỉnh topping</h3>
                            <p className="text-gray-600 text-sm">
                                Thêm topping theo sở thích
                            </p>
                        </div>
                        <div className="text-center p-6">
                            <div className="text-5xl mb-4">💳</div>
                            <h3 className="font-bold mb-2">Thanh toán linh hoạt</h3>
                            <p className="text-gray-600 text-sm">
                                5 phương thức thanh toán
                            </p>
                        </div>
                        <div className="text-center p-6">
                            <div className="text-5xl mb-4">🚀</div>
                            <h3 className="font-bold mb-2">Giao hàng nhanh</h3>
                            <p className="text-gray-600 text-sm">
                                Giao trong vòng 30 phút
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-primary text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        Sẵn sàng đặt bánh ngay?
                    </h2>
                    <p className="text-lg mb-8">
                        Trải nghiệm hương vị tuyệt vời cùng BakeryHboy Shop
                    </p>
                    <div className="flex gap-4 justify-center">
                        <a
                            href="/menu"
                            className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-secondary hover:text-white transition"
                        >
                            Xem Menu
                        </a>
                        <a
                            href="/orders"
                            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-primary transition"
                        >
                            Xem Đơn Hàng
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
