'use client';

import UploadContent from '@/components/organisms/admin/upload';
import { useAdmin } from '@/contexts/AdminContext';

export default function Admin() {
    const { isOpen } = useAdmin();
    
    return (
        <>
            <UploadContent isOpen={isOpen} />
        </>
    );
}