type Specifications = {
    id: number, 
    name: string,
    price: number,
    discount?: number,
}

export class Cart {
    private items: Specifications[] = [];
    add(item: Specifications): void {
        this.items.push(item);
    };
    getAll(): Specifications[] {
        return [...this.items];
    };
    totalWithoutDiscount(): number { 
        return this.items.reduce( 
            (sum: number, item: CartItem) => sum + item.price * item.quantity, 0, 
        ); 
    }
    totalWithDiscount(discountPercent: number): number { 
        if (discountPercent < 0 || discountPercent > 100) { throw new RangeError("discountPercent must be between 0 and 100"); 

        } 
        const base: number = this.totalWithoutDiscount(); 
        return base * (1 - discountPercent / 100); 
    }
    removeById(id: string): boolean { 
        const before: number = this.items.length; 
        this.items = this.items.filter((item: CartItem) => item.id !== id); 
        return this.items.length !== before; 
    }
    list(): readonly CartItem[] { 
        return this.items; 
    }
}