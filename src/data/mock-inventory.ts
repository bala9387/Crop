
export interface Product {
    id: number;
    name: string;
    price: number;
    stock_quantity: number;
    category_id: number;
    description: string;
    sku?: string;
    cost_price?: number;
    low_stock_threshold?: number;
    is_active?: boolean;
    created_at?: string;
}

export interface Category {
    id: number;
    name: string;
}

export interface SaleItem {
    id: number;
    product_id: number;
    quantity: number;
    unit_price: number;
    total_price: number;
}

export interface Sale {
    id: number;
    customer_id: number | null;
    total_amount: number;
    sale_date: string;
    items: SaleItem[];
    notes?: string;
    created_at?: string;
}

export const MOCK_CATEGORIES: Category[] = [
    { id: 1, name: "Seeds" },
    { id: 2, name: "Fertilizers" },
    { id: 3, name: "Tools" },
    { id: 4, name: "Pesticides" },
];

export const MOCK_PRODUCTS: Product[] = [
    { id: 1, name: "Hybrid Tomato Seeds (Pack)", price: 450, stock_quantity: 50, category_id: 1, description: "High yield variety" },
    { id: 2, name: "Organic Compost (50kg Bag)", price: 800, stock_quantity: 30, category_id: 2, description: "Rich in micronutrients" },
    { id: 3, name: "Hand Sprayer (5L)", price: 1200, stock_quantity: 15, category_id: 3, description: "Manual pump sprayer" },
    { id: 4, name: "Neem Oil (1L)", price: 350, stock_quantity: 100, category_id: 4, description: "Organic pest repellent" },
    { id: 5, name: "Paddy Seeds - Ponni (10kg)", price: 600, stock_quantity: 80, category_id: 1, description: "Traditional variety" },
    { id: 6, name: "Urea Fertilizer (50kg)", price: 266, stock_quantity: 200, category_id: 2, description: "Nitrogen rich" },
    { id: 7, name: "Sickle (Aruval)", price: 250, stock_quantity: 45, category_id: 3, description: "Heavy duty steel" },
    { id: 8, name: "Drip Tape (1000m role)", price: 1800, stock_quantity: 10, category_id: 3, description: "16mm diamater" },
];

export const MOCK_SALES: Sale[] = [
    {
        id: 101,
        customer_id: null,
        total_amount: 1700,
        sale_date: "2024-05-15T10:30:00Z",
        notes: "Cash payment",
        items: [
            { id: 1, product_id: 1, quantity: 2, unit_price: 450, total_price: 900 },
            { id: 2, product_id: 2, quantity: 1, unit_price: 800, total_price: 800 }
        ]
    },
    {
        id: 102,
        customer_id: null,
        total_amount: 350,
        sale_date: "2024-05-16T14:15:00Z",
        notes: "Customer: Ravi",
        items: [
            { id: 3, product_id: 4, quantity: 1, unit_price: 350, total_price: 350 }
        ]
    }
];
