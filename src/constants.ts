import { Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'deep-tissue',
    title: 'Deep Tissue Massage',
    description: 'Deep tissue massage is chosen when people want intense, targeted relief for chronic muscle tension, stiffness, or pain.',
    duration: 60,
    price: 120000,
    usdPrice: 40,
    category: 'massage',
    image: 'https://dakinispa.pt/wp-content/uploads/2023/07/beautiful-young-woman-receiving-massage-1-1024x681.jpg.webp',
  },
  {
    id: 'swedish-massage',
    title: 'Swedish Massage',
    description: 'Swedish massage is chosen because it’s one of the most effective ways to relieve stress, ease muscle tension, and promote overall relaxation.',
    duration: 60,
    price: 120000,
    usdPrice: 40,
    category: 'massage',
    image: 'https://cdn-iipml.nitrocdn.com/rWfaKReVEQCOWSaqJejwXIvyUPjYxlkO/assets/images/optimized/rev-5aa4df0/dragonflyskin.com/wp-content/uploads/2024/07/Swedish-Massage-Stress-Relief-Through-Massage.jpg',
  },
  {
    id: 'aromatherapy',
    title: 'Aromatherapy',
    description: 'Aromatherapy massage is chosen because it combines the physical benefits of massage with the therapeutic effects of essential oils, helping to reduce stress, improve mood, and support overall well-being.',
    duration: 60,
    price: 140000,
    usdPrice: 46,
    category: 'massage',
    image: 'https://i.pinimg.com/736x/c4/0d/f0/c40df0f634dc32a9e7db47f98896fd42.jpg',
  },
  {
    id: 'body-scrub',
    title: 'Body Scrub',
    description: 'A body scrub is done to exfoliate the skin by removing dead skin cells and impurities, helping to improve circulation, unclog pores, and reveal smoother, brighter, and healthier-looking skin.',
    duration: 60,
    price: 120000,
    usdPrice: 40,
    category: 'body',
    image: 'https://i.pinimg.com/1200x/7a/7f/c8/7a7fc8a282c3770626870a29fb310e32.jpg',
  },
  {
    id: 'body-scrub-massage',
    title: 'Body Scrub & Massage',
    description: 'A body scrub and massage is a spa treatment where the skin is exfoliated using a scrub to remove dead skin cells and impurities, followed by a massage that relaxes the muscles, improves blood circulation, and promotes overall relaxation',
    duration: 120,
    price: 150000,
    usdPrice: 50,
    category: 'body',
    image: 'https://i.pinimg.com/1200x/e0/64/69/e0646927be6587fd68f800a19b76fee2.jpg',
  },
  {
    id: 'lingam-massage',
    title: 'Lingam Massage',
    description: 'Lingam massage is a tantric practice focused on the male genitalia ("lingam" in Sanskrit), designed not only for pleasure but also for relaxation, emotional release, and healing.',
    duration: 90,
    price: 200000,
    usdPrice: 67,
    category: 'massage',
    image: 'https://www.chiangmailocator.com/images-folder/images/male-entertainment/lingam-massage-chiangmai-2.jpeg',
  },
  {
    id: 'prostate-massage',
    title: 'Prostate Massage',
    description: 'Prostate massage is a therapeutic or sensual practice that involves stimulating the prostate gland (sometimes called the "male G-spot") through the rectum.',
    duration: 90,
    price: 200000,
    usdPrice: 67,
    category: 'massage',
    image: 'https://cdn-ileblan.nitrocdn.com/yyDjADcEauKpjDLLRogeblpIqsPoHnsC/assets/images/optimized/rev-6f10275/almagia.com/wp-content/uploads/2023/10/download-44-1.jpg',
  },
  {
    id: 'body-to-body',
    title: 'Body to Body Massage',
    description: 'A body-to-body massage (B2B) is a sensual form of therapy where the therapist uses their own body, often with minimal draping and warm oils, to massage the client.',
    duration: 90,
    price: 200000,
    usdPrice: 67,
    category: 'massage',
    image: 'https://i0.wp.com/tao-erotic-massage.ro/wp-content/uploads/2017/10/body-2-body-massage.jpg?resize=300%2C200&ssl=1',
  },
  {
    id: 'erotic-nuru',
    title: 'Erotic/Nuru Massage',
    description: 'One clear reason to consider erotic massage is deep stress relief. Through gentle, sensual touch, the body activates its relaxation response, lowering stress hormones and easing both mental and physical tension',
    duration: 90,
    price: 200000,
    usdPrice: 67,
    category: 'massage',
    image: 'https://prague-fenix.cz/wp-content/uploads/2024/03/why-needs-erotic-massage-3-1.jpg',
  },
  {
    id: 'full-package',
    title: 'Full Package',
    description: 'Our Full Package Massage is the ultimate indulgence, combining multiple therapies into one luxurious experience. It includes a relaxing full-body massage, exfoliating body and more..',
    duration: 120,
    price: 300000,
    usdPrice: 90,
    category: 'spa',
    image: 'https://www.spamassage.cz/wp-content/uploads/2022/11/c5b68d4e-c4b8-4916-8229-3eca2cc23fa0.jpg',
  }
];

export const SERVICE_AREAS = [
  'Kololo',
  'Ntinda',
  'Bugolobi',
  'Entebbe',
  'Naguru',
  'Mbuya',
  'Kireka',
  'Muyenga',
  'Bukoto',
  'Nsambya',
  'Munyonyo',
  'Ggaba',
  'Makindye'
];

export const HOTELS = [
  'Fairway Hotel',
  'Sheraton Kampala Hotel',
  'Kampala Serena Hotel',
  'Protea Hotel by Marriott',
  'Hilton Garden Inn',
  'Skyz Hotel Naguru',
  'Golden Tulip Canaan',
  'Mestil Hotel & Residences',
  'Onomo Hotel',
  'Golf Course Hotel',
  'Silver Springs',
  'Munyonyo Hotel',
  'Four Points Hotel',
  'Emin Pasha Hotel',
  'Platon Hotel',
  'Speke Resort'
];

export const TIME_SLOTS = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
  '05:00 PM', '06:00 PM'
];

export const REVIEWS = [
  {
    id: 1,
    name: "Sarah M.",
    text: "The best mobile massage in Kampala! Professional and very relaxing. They brought everything needed for a full spa experience at home.",
    rating: 5,
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "David K.",
    text: "Excellent service, they arrived on time and the massage was incredible. Very professional therapists who know exactly what they are doing.",
    rating: 5,
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Linda A.",
    text: "Highly recommend Oasis Spa for anyone looking for a premium home spa experience. The aromatherapy massage was exactly what I needed.",
    rating: 5,
    date: "3 weeks ago"
  }
];
