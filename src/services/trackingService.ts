import { db, auth } from '../firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firebaseUtils';

export type EventType = 'impression' | 'click' | 'conversion';

export interface TrackingEvent {
  offerId: string;
  partnerName: string;
  eventType: EventType;
  revenue?: number;
}

export const logOfferEvent = async (event: TrackingEvent) => {
  const user = auth.currentUser;
  if (!user) return;

  try {
    await addDoc(collection(db, 'offer_events'), {
      userId: user.uid,
      offerId: event.offerId,
      partnerName: event.partnerName,
      eventType: event.eventType,
      revenue: event.revenue || 0,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'offer_events');
  }
};

export const getUserRevenue = async (userId: string) => {
  try {
    const q = query(
      collection(db, 'offer_events'),
      where('userId', '==', userId),
      where('eventType', '==', 'conversion')
    );
    const snapshot = await getDocs(q);
    let totalRevenue = 0;
    snapshot.forEach(doc => {
      totalRevenue += doc.data().revenue || 0;
    });
    return totalRevenue;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'offer_events');
    return 0;
  }
};
