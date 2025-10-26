'use client';

import { useEffect, useState } from 'react';
import { availablePaymentMethods } from '@/lib/patterns/strategy/PaymentStrategy';

interface Cake {
    id: number;
    name: string;
    description: string;
    basePrice: number;
    image: string;
}

interface Topping {
    id: number;
    name: string;
    price: number;
}

interface CartItem {
    cake: Cake;
    quantity: number;
    selectedToppings: Topping[];
}

export default function CartPage() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [customerName, setCustomerName] = useState('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadCart();
    }, []);

    const loadCart = () => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }
    };

    const removeFromCart = (index: number) => {
        const newCart = cart.filter((_, i) => i !== index);
        localStorage.setItem('cart', JSON.stringify(newCart));
        setCart(newCart);
    };

    const updateQuantity = (index: number, newQuantity: number) => {
        if (newQuantity < 1) return;
        const newCart = [...cart];
        newCart[index].quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(newCart));
        setCart(newCart);
    };

    const calculateItemTotal = (item: CartItem) => {
        const toppingTotal = item.selectedToppings.reduce(
            (sum, t) => sum + t.price,
            0
        );
        return (item.cake.basePrice + toppingTotal) * item.quantity;
    };

    const calculateTotal = () => {
        return cart.reduce((sum, item) => sum + calculateItemTotal(item), 0);
    };

    const handleCheckout = async () => {
        if (!customerName || !customerEmail || !customerPhone) {
            alert('Vui lòng điền đầy đủ thông tin!');
            return;
        }

        if (cart.length === 0) {
            alert('Giỏ hàng trống!');
            return;
        }

        setLoading(true);

        try {
            const orderData = {
                customerName,
                customerEmail,
                customerPhone,
                paymentMethod,
                notes,
                items: cart.map((item) => ({
                    cakeId: item.cake.id,
                    quantity: item.quantity,
                    toppings: item.selectedToppings.map((t) => t.id),
                })),
            };

            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(orderData),
            });

            const result = await response.json();

            if (result.success) {
                alert(
                    `✅ Đặt hàng thành công!\n\n${result.data.payment.message}\n\nMã đơn hàng: #${result.data.order.id}`
                );
                localStorage.removeItem('cart');
                window.location.href = '/orders';
            } else {
                alert('❌ Đặt hàng thất bại: ' + result.error);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('❌ Có lỗi xảy ra khi đặt hàng');
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen py-16">
                <div className="container mx-auto px-4 text-center">
                    <div className="text-8xl mb-6">🛒</div>
                    <h1 className="text-3xl font-bold mb-4">Giỏ hàng trống</h1>
                    <p className="text-gray-600 mb-8">
                        Chưa có sản phẩm nào trong giỏ hàng
                    </p>
                    <a
                        href="/menu"
                        className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-accent transition inline-block"
                    >
                        Quay lại Menu
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-8 text-center text-primary">
                    🛒 Giỏ Hàng
                </h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-lg p-6">
                            <h2 className="text-2xl font-bold mb-4">Sản phẩm đã chọn</h2>
                            <div className="space-y-4">
                                {cart.map((item, index) => (
                                    <div
                                        key={index}
                                        className="border rounded-lg p-4 hover:shadow-md transition"
                                    >
                                        <div className="flex gap-4">
                                            <div className="text-5xl">{item.cake.image}</div>
                                            <div className="flex-1">
                                                <h3 className="font-bold text-lg">{item.cake.name}</h3>
                                                <p className="text-sm text-gray-600 mb-2">
                                                    {item.cake.basePrice.toLocaleString('vi-VN')} VNĐ
                                                </p>
                                                {item.selectedToppings.length > 0 && (
                                                    <div className="mb-2">
                                                        <p className="text-sm font-semibold text-primary">
                                                            Toppings:
                                                        </p>
                                                        <ul className="text-sm text-gray-600">
                                                            {item.selectedToppings.map((topping) => (
                                                                <li key={topping.id}>
                                                                    + {topping.name} (+
                                                                    {topping.price.toLocaleString('vi-VN')} VNĐ)
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                                <div className="flex items-center gap-4 mt-3">
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() =>
                                                                updateQuantity(index, item.quantity - 1)
                                                            }
                                                            className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                                                        >
                                                            -
                                                        </button>
                                                        <span className="font-bold w-8 text-center">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() =>
                                                                updateQuantity(index, item.quantity + 1)
                                                            }
                                                            className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(index)}
                                                        className="text-red-500 hover:text-red-700 font-semibold ml-auto"
                                                    >
                                                        🗑️ Xóa
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xl font-bold text-primary">
                                                    {calculateItemTotal(item).toLocaleString('vi-VN')} VNĐ
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Checkout Form */}
                    <div>
                        <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
                            <h2 className="text-2xl font-bold mb-4">Thông tin đặt hàng</h2>

                            <div className="space-y-4 mb-6">
                                <div>
                                    <label className="block font-semibold mb-1">Họ tên *</label>
                                    <input
                                        type="text"
                                        value={customerName}
                                        onChange={(e) => setCustomerName(e.target.value)}
                                        className="w-full border rounded px-3 py-2"
                                        placeholder="Nguyễn Văn A"
                                    />
                                </div>

                                <div>
                                    <label className="block font-semibold mb-1">Email *</label>
                                    <input
                                        type="email"
                                        value={customerEmail}
                                        onChange={(e) => setCustomerEmail(e.target.value)}
                                        className="w-full border rounded px-3 py-2"
                                        placeholder="example@email.com"
                                    />
                                </div>

                                <div>
                                    <label className="block font-semibold mb-1">
                                        Số điện thoại *
                                    </label>
                                    <input
                                        type="tel"
                                        value={customerPhone}
                                        onChange={(e) => setCustomerPhone(e.target.value)}
                                        className="w-full border rounded px-3 py-2"
                                        placeholder="0912345678"
                                    />
                                </div>

                                <div>
                                    <label className="block font-semibold mb-2">
                                        Phương thức thanh toán * (Strategy Pattern)
                                    </label>
                                    <div className="space-y-2">
                                        {availablePaymentMethods.map((method) => (
                                            <label
                                                key={method.type}
                                                className="flex items-center gap-3 p-3 border rounded cursor-pointer hover:bg-gray-50"
                                            >
                                                <input
                                                    type="radio"
                                                    name="payment"
                                                    value={method.type}
                                                    checked={paymentMethod === method.type}
                                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                                    className="w-5 h-5"
                                                />
                                                <div className="flex-1">
                                                    <p className="font-semibold">
                                                        {method.icon} {method.name}
                                                    </p>
                                                    <p className="text-sm text-gray-600">
                                                        {method.description}
                                                    </p>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block font-semibold mb-1">Ghi chú</label>
                                    <textarea
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        className="w-full border rounded px-3 py-2"
                                        rows={3}
                                        placeholder="Ghi chú thêm về đơn hàng..."
                                    ></textarea>
                                </div>
                            </div>

                            <div className="border-t pt-4 mb-6">
                                <div className="flex justify-between text-lg mb-2">
                                    <span>Số lượng:</span>
                                    <span className="font-bold">
                                        {cart.reduce((sum, item) => sum + item.quantity, 0)} sản
                                        phẩm
                                    </span>
                                </div>
                                <div className="flex justify-between text-xl">
                                    <span className="font-bold">Tổng cộng:</span>
                                    <span className="text-2xl font-bold text-primary">
                                        {calculateTotal().toLocaleString('vi-VN')} VNĐ
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={handleCheckout}
                                disabled={loading}
                                className={`w-full py-3 rounded-lg font-bold text-lg transition ${loading
                                        ? 'bg-gray-300 cursor-not-allowed'
                                        : 'bg-primary text-white hover:bg-accent'
                                    }`}
                            >
                                {loading ? '⏳ Đang xử lý...' : '✅ Đặt hàng ngay'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
