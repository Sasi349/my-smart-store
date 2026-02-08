import { Module, UserRole } from '@/types';

// Superadmin modules
export const superadminModules: Module[] = [
    {
        id: 'users',
        name: 'Users',
        icon: 'Users',
        path: '/dashboard/users',
        description: 'Manage system users and their profiles',
    },
    {
        id: 'role-permissions',
        name: 'Role Permissions',
        icon: 'Shield',
        path: '/dashboard/role-permissions',
        description: 'Configure roles and their permissions',
    },
    {
        id: 'stores',
        name: 'Stores',
        icon: 'Store',
        path: '/dashboard/stores',
        description: 'Manage store locations and settings',
    },
    {
        id: 'settings',
        name: 'Settings',
        icon: 'Settings',
        path: '/dashboard/settings',
        description: 'System settings and theme customization',
    },
];

// Store admin modules
export const storeadminModules: Module[] = [
    {
        id: 'customers',
        name: 'Customers',
        icon: 'UserCheck',
        path: '/dashboard/customers',
        description: 'Manage customer information and records',
    },
    {
        id: 'products',
        name: 'Products',
        icon: 'Package',
        path: '/dashboard/products',
        description: 'Manage product inventory and catalog',
    },
    {
        id: 'billing',
        name: 'Billing',
        icon: 'Receipt',
        path: '/dashboard/billing',
        description: 'Handle billing and invoices',
    },
];

export const getModulesByRole = (role: UserRole): Module[] => {
    switch (role) {
        case 'superadmin':
            return superadminModules;
        case 'storeadmin':
            return storeadminModules;
        default:
            return [];
    }
};
