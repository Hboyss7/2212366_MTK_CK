'use client';

import { useEffect, useState } from 'react';

interface Cake {
    id: number;
    name: string;
    description: string;
    basePrice: number;
    image: string;
    category: string;
}

interface Topping {
    id: number;
    name: string;
    description: string;
    price: number;
    type: string;
}

interface CartItem {
    cake: Cake;
    quantity: number;
    selectedToppings: Topping[];
}

export default function MenuPage() {
    const [cakes, setCakes] = useState<Cake[]>([]);
    const [toppings, setToppings] = useState<Topping[]>([]);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [selectedCake, setSelectedCake] = useState<Cake | null>(null);
    const [selectedToppings, setSelectedToppings] = useState<number[]>([]);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
        loadCart();
    }, []);

    const fetchData = async () => {
        try {
            const [cakesRes, toppingsRes] = await Promise.all([
                fetch('/api/cakes'),
                fetch('/api/toppings'),
            ]);

            const cakesData = await cakesRes.json();
            const toppingsData = await toppingsRes.json();

            if (cakesData.success) setCakes(cakesData.data);
            if (toppingsData.success) setToppings(toppingsData.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadCart = () => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }
    };

    const saveCart = (newCart: CartItem[]) => {
        localStorage.setItem('cart', JSON.stringify(newCart));
        setCart(newCart);
    };

    const addToCart = () => {
        if (!selectedCake) return;

        const selectedToppingObjects = toppings.filter((t) =>
            selectedToppings.includes(t.id)
        );

        const newItem: CartItem = {
            cake: selectedCake,
            quantity,
            selectedToppings: selectedToppingObjects,
        };

        const newCart = [...cart, newItem];
        saveCart(newCart);

        // Reset
        setSelectedCake(null);
        setSelectedToppings([]);
        setQuantity(1);

        alert('Đã thêm vào giỏ hàng!');
    };

    const toggleTopping = (toppingId: number) => {
        if (selectedToppings.includes(toppingId)) {
            setSelectedToppings(selectedToppings.filter((id) => id !== toppingId));
        } else {
            setSelectedToppings([...selectedToppings, toppingId]);
        }
    };

    const calculateTotal = () => {
        if (!selectedCake) return 0;
        const toppingTotal = selectedToppings.reduce((sum, id) => {
            const topping = toppings.find((t) => t.id === id);
            return sum + (topping?.price || 0);
        }, 0);
        return (selectedCake.basePrice + toppingTotal) * quantity;
    };

    const cartTotal = cart.reduce((sum, item) => {
        const toppingTotal = item.selectedToppings.reduce(
            (tSum, t) => tSum + t.price,
            0
        );
        return sum + (item.cake.basePrice + toppingTotal) * item.quantity;
    }, 0);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-2xl">Đang tải...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-8 text-center text-primary">
                    🍰 Menu Bánh Ngọt
                </h1>

                {/* Cart Summary */}
                <div className="bg-primary text-white p-4 rounded-lg mb-8 flex justify-between items-center">
                    <div>
                        <span className="font-bold">Giỏ hàng: </span>
                        <span>{cart.length} sản phẩm</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-xl font-bold">
                            {cartTotal.toLocaleString('vi-VN')} VNĐ
                        </span>
                        <a
                            href="/cart"
                            className="bg-white text-primary px-6 py-2 rounded-full font-semibold hover:bg-secondary hover:text-white transition"
                        >
                            Xem giỏ hàng
                        </a>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Cake List */}
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Chọn bánh</h2>
                        <div className="grid gap-4">
                            {cakes.map((cake) => (
                                <div
                                    key={cake.id}
                                    className={`p-4 border-2 rounded-lg cursor-pointer transition ${selectedCake?.id === cake.id
                                            ? 'border-primary bg-secondary/20'
                                            : 'border-gray-200 hover:border-primary'
                                        }`}
                                    onClick={() => setSelectedCake(cake)}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="text-5xl">{cake.image}</div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg">{cake.name}</h3>
                                            <p className="text-sm text-gray-600">
                                                {cake.description}
                                            </p>
                                            <p className="text-primary font-bold mt-2">
                                                {cake.basePrice.toLocaleString('vi-VN')} VNĐ
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Toppings & Add to Cart */}
                    <div>
                        {selectedCake ? (
                            <div className="bg-white p-6 rounded-lg shadow-lg sticky top-4">
                                <h2 className="text-2xl font-bold mb-4">
                                    Tùy chỉnh bánh (Decorator Pattern)
                                </h2>

                                <div className="mb-6">
                                    <h3 className="font-bold mb-2">Bánh đã chọn:</h3>
                                    <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded">
                                        <span className="text-3xl">{selectedCake.image}</span>
                                        <div>
                                            <p className="font-bold">{selectedCake.name}</p>
                                            <p className="text-sm text-gray-600">
                                                {selectedCake.basePrice.toLocaleString('vi-VN')} VNĐ
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <h3 className="font-bold mb-3">Chọn toppings:</h3>
                                    <div className="grid gap-2">
                                        {toppings.map((topping) => (
                                            <label
                                                key={topping.id}
                                                className="flex items-center gap-3 p-3 border rounded cursor-pointer hover:bg-gray-50"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selectedToppings.includes(topping.id)}
                                                    onChange={() => toggleTopping(topping.id)}
                                                    className="w-5 h-5"
                                                />
                                                <div className="flex-1">
                                                    <p className="font-semibold">{topping.name}</p>
                                                    <p className="text-sm text-gray-600">
                                                        {topping.description}
                                                    </p>
                                                </div>
                                                <p className="text-primary font-bold">
                                                    +{topping.price.toLocaleString('vi-VN')} VNĐ
                                                </p>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <h3 className="font-bold mb-2">Số lượng:</h3>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="bg-gray-200 px-4 py-2 rounded font-bold hover:bg-gray-300"
                                        >
                                            -
                                        </button>
                                        <span className="text-xl font-bold w-12 text-center">
                                            {quantity}
                                        </span>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="bg-gray-200 px-4 py-2 rounded font-bold hover:bg-gray-300"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="border-t pt-4 mb-6">
                                    <div className="flex justify-between text-lg mb-2">
                                        <span>Tổng cộng:</span>
                                        <span className="text-2xl font-bold text-primary">
                                            {calculateTotal().toLocaleString('vi-VN')} VNĐ
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={addToCart}
                                    className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-accent transition text-lg"
                                >
                                    🛒 Thêm vào giỏ hàng
                                </button>
                            </div>
                        ) : (
                            <div className="bg-gray-100 p-12 rounded-lg text-center">
                                <div className="text-6xl mb-4">🍰</div>
                                <p className="text-gray-600">
                                    Vui lòng chọn một loại bánh để tùy chỉnh
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
