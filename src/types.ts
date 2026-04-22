export interface Service {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  price: number;
  usdPrice: number;
  category: 'massage' | 'spa' | 'facial' | 'body';
  image: string;
}

export interface Booking {
  id: string;
  serviceId: string;
  date: Date;
  time: string;
  customerName: string;
  customerEmail: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}
