export interface Customer {
    id: string;
    name: string;
    email: string;
    mobile: string;
    address: string;
    lastPurchaseDate: string;
    totalPurchases: number;
    avatar?: string;
}

export const customers: Customer[] = [
    {
        id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        mobile: '+91 98765 43210',
        address: '123, Main Street, Chennai, TN',
        lastPurchaseDate: '2024-02-01',
        totalPurchases: 15400,
    },
    {
        id: '2',
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        mobile: '+91 87654 32109',
        address: '456, Park Avenue, Bangalore, KA',
        lastPurchaseDate: '2024-01-28',
        totalPurchases: 8250,
    },
    {
        id: '3',
        name: 'Robert Johnson',
        email: 'robert.j@example.com',
        mobile: '+91 76543 21098',
        address: '789, Lake View, Hyderabad, TS',
        lastPurchaseDate: '2023-12-15',
        totalPurchases: 2500,
    },
    {
        id: '4',
        name: 'Emily Davis',
        email: 'emily.d@example.com',
        mobile: '+91 65432 10987',
        address: '321, Hill Top, Mumbai, MH',
        lastPurchaseDate: '2024-02-05',
        totalPurchases: 65000,
    },
    {
        id: '5',
        name: 'Michael Wilson',
        email: 'michael.w@example.com',
        mobile: '+91 54321 09876',
        address: '654, Sea Breeze, Goa, GA',
        lastPurchaseDate: '2024-01-10',
        totalPurchases: 1200,
    },
    {
        id: '6',
        name: 'Sarah Brown',
        email: 'sarah.b@example.com',
        mobile: '+91 43210 98765',
        address: '987, Green Valley, Pune, MH',
        lastPurchaseDate: '2024-02-07',
        totalPurchases: 32000,
    },
    {
        id: '7',
        name: 'David Miller',
        email: 'david.m@example.com',
        mobile: '+91 32109 87654',
        address: '147, Sunset Blvd, Delhi, DL',
        lastPurchaseDate: '2023-11-20',
        totalPurchases: 950,
    },
    {
        id: '8',
        name: 'Jessica Taylor',
        email: 'jessica.t@example.com',
        mobile: '+91 21098 76543',
        address: '258, Riverside Dr, Kolkata, WB',
        lastPurchaseDate: '2024-01-30',
        totalPurchases: 18900,
    },
    {
        id: '9',
        name: 'James Anderson',
        email: 'james.a@example.com',
        mobile: '+91 10987 65432',
        address: '369, Mountain View, Shimla, HP',
        lastPurchaseDate: '2024-02-03',
        totalPurchases: 4200,
    },
    {
        id: '10',
        name: 'Lisa Thomas',
        email: 'lisa.t@example.com',
        mobile: '+91 09876 54321',
        address: '741, Ocean Drive, Cochin, KL',
        lastPurchaseDate: '2024-01-25',
        totalPurchases: 56000,
    },
    {
        id: '11',
        name: 'Daniel White',
        email: 'daniel.w@example.com',
        mobile: '+91 98765 01234',
        address: '852, City Centre, Ahmedabad, GJ',
        lastPurchaseDate: '2023-12-05',
        totalPurchases: 1100,
    },
    {
        id: '12',
        name: 'Karen Harris',
        email: 'karen.h@example.com',
        mobile: '+91 87654 12345',
        address: '963, Tech Park, Bangalore, KA',
        lastPurchaseDate: '2024-02-06',
        totalPurchases: 28500,
    },
];

export const getCustomers = (page: number = 1, limit: number = 10, query: string = '') => {
    let filtered = customers;

    if (query) {
        const lowerQuery = query.toLowerCase();
        filtered = customers.filter(
            (c) =>
                c.name.toLowerCase().includes(lowerQuery) ||
                c.mobile.includes(query) ||
                c.email.toLowerCase().includes(lowerQuery) ||
                c.address.toLowerCase().includes(lowerQuery)
        );
    }

    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedData = filtered.slice(startIndex, endIndex);

    return {
        customers: paginatedData,
        totalPages,
        totalItems,
        currentPage: page,
    };
};
