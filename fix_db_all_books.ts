import { db } from './services/firebase';
import { doc, deleteDoc, setDoc } from 'firebase/firestore';

async function fix() {
    console.log('Fixing DB...');
    const idsToDelete = [
        'book-atomic-habits',
        'book-the-alchemist',
        'book-think-and-grow-rich',
        'book-gitanjali',
        'book-sapiens',
        'book-psychology-of-money',
        'book-ikigai',
        'book-deep-work'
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
