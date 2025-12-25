import { redirect } from 'next/navigation';
import { use } from 'react';
const VALID_COLLECTIONS = ['winter-2025', 'autumn-2025', 'jewelry-2025'];

export default function CollectionPage({ params }: { params: Promise<{ collection: string;}> }) {
    const {collection} = use(params);
        redirect(`/collections#${collection}`);
    
}