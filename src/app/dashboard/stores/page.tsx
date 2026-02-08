'use client';

import { ModulePage } from '@/components/common/module-page';
import { Store } from 'lucide-react';

export default function StoresPage() {
    return (
        <ModulePage
            title="Stores"
            description="Manage store locations and settings"
            icon={<Store className="h-8 w-8 text-primary" />}
        />
    );
}
