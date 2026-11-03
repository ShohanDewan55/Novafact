import { db } from './services/firebase';
import { doc, deleteDoc } from 'firebase/firestore';

async function fix() {
    console.log('Fixing DB...');
    const idsToDelete = [
        'pers-kazi-nazrul',
        'pers-bangabandhu',
        'pers-tagore',
        'pers-einstein',
        'pers-apjadbul'
    ];
    for (const id of idsToDelete) {
        try {
            await deleteDoc(doc(db, 'custom_facts', id));
            console.log('Deleted', id);
        } catch (e) {
            console.error('Error deleting', id, e);
        }
    }
    console.log('Done');
    process.exit(0);
}
fix();
