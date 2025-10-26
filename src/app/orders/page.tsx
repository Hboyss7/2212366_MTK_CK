'use client';

import { useEffect, useState } from 'react';

interface Order {
    id: number;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    totalAmount: number;
    paymentMethod: string;
    paymentStatus: string;
    orderStatus: string;
    notes?: string;
    createdAt: string;
    items: any[];
}

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await fetch('/api/orders');
            const data = await response.json();

            if (data.success) {
                setOrders(data.data);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const getPaymentMethodLabel = (method: string) => {
        const methods: any = {
            cash: '💵 Tiền mặt',
            credit_card: '💳 Thẻ tín dụng',
            momo: '📱 MoMo',
            zalopay: '📱 ZaloPay',
            bank_transfer: '🏦 Chuyển khoản',
        };
        return methods[method] || method;
    };

    const getStatusBadge = (status: string) => {
        const badges: any = {
            pending: 'bg-yellow-100 text-yellow-800',
            completed: 'bg-green-100 text-green-800',
            processing: 'bg-blue-100 text-blue-800',
            cancelled: 'bg-red-100 text-red-800',
            failed: 'bg-red-100 text-red-800',
        };
        return badges[status] || 'bg-gray-100 text-gray-800';
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-2xl">Đang tải đơn hàng...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-8 text-center text-primary">
                    📦 Đơn Hàng Của Bạn
                </h1>

                {orders.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="text-8xl mb-6">📦</div>
                        <h2 className="text-2xl font-bold mb-4">Chưa có đơn hàng nào</h2>
                        <p className="text-gray-600 mb-8">
                            Hãy đặt món bánh yêu thích của bạn!
                        </p>
                        <a
                            href="/menu"
                            className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-accent transition inline-block"
                        >
                            Xem Menu
                        </a>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
                            >
                                <div className="flex flex-wrap justify-between items-start mb-4">
                                    <div>
                                        <h2 className="text-2xl font-bold mb-2">
                                            Đơn hàng #{order.id}
                                        </h2>
                                        <p className="text-gray-600">
                                            Ngày đặt:{' '}
                                            {new Date(order.createdAt).toLocaleString('vi-VN')}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <div className="flex gap-2 mb-2">
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusBadge(
                                                    order.orderStatus
                                                )}`}
                                            >
                                                {order.orderStatus}
                                            </span>
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusBadge(
                                                    order.paymentStatus
                                                )}`}
                                            >
                                                {order.paymentStatus}
                                            </span>
                                        </div>
                                        <p className="text-2xl font-bold text-primary">
                                            {order.totalAmount.toLocaleString('vi-VN')} VNĐ
                                        </p>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded">
                                    <div>
                                        <p className="text-sm text-gray-600">Khách hàng</p>
                                        <p className="font-semibold">{order.customerName}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Email</p>
                                        <p className="font-semibold">{order.customerEmail}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Số điện thoại</p>
                                        <p className="font-semibold">{order.customerPhone}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">
                                            Phương thức thanh toán
                                        </p>
                                        <p className="font-semibold">
                                            {getPaymentMethodLabel(order.paymentMethod)}
                                        </p>
                                    </div>
                                </div>

                                {order.notes && (
                                    <div className="mb-4 p-3 bg-yellow-50 rounded">
                                        <p className="text-sm text-gray-600 mb-1">Ghi chú:</p>
                                        <p className="italic">{order.notes}</p>
                                    </div>
                                )}

                                <div>
                                    <h3 className="font-bold mb-3">Chi tiết đơn hàng:</h3>
                                    <div className="space-y-2">
                                        {order.items.map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex justify-between items-center p-3 bg-gray-50 rounded"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className="text-2xl">{item.cake.image}</span>
                                                    <div>
                                                        <p className="font-semibold">{item.cake.name}</p>
                                                        <p className="text-sm text-gray-600">
                                                            Số lượng: {item.quantity}
                                                        </p>
                                                        {item.toppings && item.toppings.length > 0 && (
                                                            <p className="text-sm text-primary">
                                                                + Toppings:{' '}
                                                                {item.toppings
                                                                    .map((t: any) => t.topping.name)
                                                                    .join(', ')}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold">
                                                        {item.cakePrice.toLocaleString('vi-VN')} VNĐ
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
