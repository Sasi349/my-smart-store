'use client';

import { ModulePage } from '@/components/common/module-page';
import { Users } from 'lucide-react';

export default function UsersPage() {
    return (
        <ModulePage
            title="Users"
            description="Manage system users and their profiles"
            icon={<Users className="h-8 w-8 text-primary" />}
        />
    );
}
