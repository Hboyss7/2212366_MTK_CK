/**
 * DECORATOR PATTERN
 * 
 * Mẫu thiết kế Decorator cho phép thêm chức năng mới vào một đối tượng
 * một cách linh hoạt mà không cần thay đổi cấu trúc của nó.
 * 
 * Trong dự án này, Decorator được dùng để:
 * - Thêm toppings vào bánh
 * - Mỗi topping tự động cộng giá vào tổng tiền
 * - Có thể thêm nhiều toppings theo ý muốn
 */

/**
 * Interface chung cho tất cả các loại bánh
 */
export interface ICake {
    getName(): string;
    getDescription(): string;
    getPrice(): number;
    getImage(): string;
}

/**
 * Class bánh cơ bản (Component)
 */
export class BasicCake implements ICake {
    constructor(
        private name: string,
        private description: string,
        private basePrice: number,
        private image: string
    ) { }

    getName(): string {
        return this.name;
    }

    getDescription(): string {
        return this.description;
    }

    getPrice(): number {
        return this.basePrice;
    }

    getImage(): string {
        return this.image;
    }
}

/**
 * Abstract Decorator class
 * Đây là lớp cơ sở cho tất cả các decorator (toppings)
 */
export abstract class CakeDecorator implements ICake {
    constructor(protected cake: ICake) { }

    getName(): string {
        return this.cake.getName();
    }

    getDescription(): string {
        return this.cake.getDescription();
    }

    getPrice(): number {
        return this.cake.getPrice();
    }

    getImage(): string {
        return this.cake.getImage();
    }
}

/**
 * Concrete Decorators - Các loại toppings cụ thể
 */

export class ChocolateDecorator extends CakeDecorator {
    constructor(cake: ICake, private price: number = 20000) {
        super(cake);
    }

    getName(): string {
        return this.cake.getName() + ' + Socola Chip';
    }

    getDescription(): string {
        return this.cake.getDescription() + ', thêm socola chip Bỉ cao cấp';
    }

    getPrice(): number {
        return this.cake.getPrice() + this.price;
    }
}

export class CreamDecorator extends CakeDecorator {
    constructor(cake: ICake, private price: number = 15000) {
        super(cake);
    }

    getName(): string {
        return this.cake.getName() + ' + Kem Tươi';
    }

    getDescription(): string {
        return this.cake.getDescription() + ', thêm kem tươi whipping cream';
    }

    getPrice(): number {
        return this.cake.getPrice() + this.price;
    }
}

export class FruitDecorator extends CakeDecorator {
    constructor(
        cake: ICake,
        private fruitName: string,
        private price: number = 30000
    ) {
        super(cake);
    }

    getName(): string {
        return this.cake.getName() + ` + ${this.fruitName}`;
    }

    getDescription(): string {
        return this.cake.getDescription() + `, thêm ${this.fruitName} tươi`;
    }

    getPrice(): number {
        return this.cake.getPrice() + this.price;
    }
}

export class NutDecorator extends CakeDecorator {
    constructor(
        cake: ICake,
        private nutName: string,
        private price: number = 25000
    ) {
        super(cake);
    }

    getName(): string {
        return this.cake.getName() + ` + ${this.nutName}`;
    }

    getDescription(): string {
        return this.cake.getDescription() + `, thêm ${this.nutName} rang giòn`;
    }

    getPrice(): number {
        return this.cake.getPrice() + this.price;
    }
}

export class CreamCheeseDecorator extends CakeDecorator {
    constructor(cake: ICake, private price: number = 40000) {
        super(cake);
    }

    getName(): string {
        return this.cake.getName() + ' + Phô Mai Kem';
    }

    getDescription(): string {
        return this.cake.getDescription() + ', thêm cream cheese Philadelphia';
    }

    getPrice(): number {
        return this.cake.getPrice() + this.price;
    }
}

/**
 * Helper function để tạo decorator theo type
 */
export function createToppingDecorator(
    cake: ICake,
    toppingType: string,
    toppingName: string,
    price: number
): ICake {
    switch (toppingType) {
        case 'chocolate':
            return new ChocolateDecorator(cake, price);
        case 'cream':
            if (toppingName.toLowerCase().includes('phô mai')) {
                return new CreamCheeseDecorator(cake, price);
            }
            return new CreamDecorator(cake, price);
        case 'fruit':
            return new FruitDecorator(cake, toppingName, price);
        case 'nut':
            return new NutDecorator(cake, toppingName, price);
        default:
            return cake;
    }
}
