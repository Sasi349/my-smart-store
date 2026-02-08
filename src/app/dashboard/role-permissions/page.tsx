'use client';

import { ModulePage } from '@/components/common/module-page';
import { Shield } from 'lucide-react';

export default function RolePermissionsPage() {
    return (
        <ModulePage
            title="Role Permissions"
            description="Configure roles and their permissions"
            icon={<Shield className="h-8 w-8 text-primary" />}
        />
    );
}
