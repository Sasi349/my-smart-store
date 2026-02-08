import { User } from '@/types';

// Dummy users data for authentication
export const users: (User & { password: string })[] = [
    {
        id: '1',
        email: 'superadmin@gmail.com',
        name: 'Super Admin',
        role: 'superadmin',
        password: 'Test@1234',
        avatar: undefined,
    },
    {
        id: '2',
        email: 'storeadmin@gmail.com',
        name: 'Store Admin',
        role: 'storeadmin',
        password: 'Test@1234',
        avatar: undefined,
        mobile: '+91 98765 43210',
        address: '123, Tech Park, Bangalore, Karnataka - 560001',
        companyName: 'Smart Retail Solutions',
        gstin: '29ABCDE1234F1Z5',
        pan: 'ABCDE1234F',
        accountNumber: '987654321098',
        accountName: 'Smart Retail Solutions Pvt Ltd',
    },
];

export const validateUser = (email: string, password: string) => {
    const user = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (user) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password: _, ...userWithoutPassword } = user;
        return userWithoutPassword as User;
    }
    return null;
};
