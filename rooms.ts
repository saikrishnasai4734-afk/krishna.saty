export type ListingTab = 'Rent' | 'PG/Co-living' | 'Commercial';

export type QuickCategory = 'Hotel' | 'Lodge' | 'Luxury';

export interface RoomListing {
    id: string;
    title: string;
    location: string;
    address: string;
    tab: ListingTab;
    type: string;
    quickTag?: QuickCategory;
    image: string;
    /** Public estimated rent range shown to visitors; original rent is shared only on flat visit */
    estimatedMin: number;
    estimatedMax: number;
    estimatedRentLabel: string;
    utilitiesNote: string;
    beds: number;
    baths: number;
    sqft: number;
    rating: number;
    ownerName: string;
    ownerVerified: boolean;
    /** Direct contact channels */
    ownerWhatsApp: string;
    ownerInstagram: string;
    availableFrom: string;
    highlights: string[];
}

export interface OwnerEnquiry {
    id: string;
    roomId: string;
    roomTitle: string;
    location: string;
    channel: 'WhatsApp' | 'Instagram';
    timestamp: string;
}

export const LISTING_TABS: ListingTab[] = ['Rent', 'PG/Co-living', 'Commercial'];

export const QUICK_CATEGORIES: QuickCategory[] = ['Hotel', 'Lodge', 'Luxury'];

export const TRENDING_LOCATIONS: string[] = [
    'Madhapur',
    'Gachibowli',
    'Kondapur',
    'Hitech City',
    'Kukatpally',
];

export const ALL_LOCATIONS: string[] = [
    'Madhapur',
    'Gachibowli',
    'Kondapur',
    'Hitech City',
    'Kukatpally',
    'Banjara Hills',
    'Jubilee Hills',
    'Ameerpet',
    'Begumpet',
    'Secunderabad',
    'Manikonda',
    'Shamshabad',
];

export const PROPERTY_TYPES_BY_TAB: Record<ListingTab, string[]> = {
    Rent: ['Studio Room', 'Ensuite Room', '1 BHK Flat', '2 BHK Flat', 'Hotel', 'Lodge', 'Luxury'],
    'PG/Co-living': ['Private Room', 'Twin Sharing', 'Co-living Studio', 'Lodge'],
    Commercial: ['Office Suite', 'Retail Space', 'Co-working Desk', 'Studio Loft'],
};

export interface BudgetOption {
    label: string;
    min: number;
    max: number;
}

export const BUDGET_OPTIONS_BY_TAB: Record<ListingTab, BudgetOption[]> = {
    Rent: [
        { label: 'Est. Under ₹12,000/mo', min: 0, max: 12000 },
        { label: 'Est. ₹12,000 – ₹22,000/mo', min: 12000, max: 22000 },
        { label: 'Est. ₹22,000 – ₹38,000/mo', min: 22000, max: 38000 },
        { label: 'Est. ₹38,000+/mo', min: 38000, max: Infinity },
    ],
    'PG/Co-living': [
        { label: 'Est. Under ₹8,000/mo', min: 0, max: 8000 },
        { label: 'Est. ₹8,000 – ₹13,000/mo', min: 8000, max: 13000 },
        { label: 'Est. ₹13,000 – ₹20,000/mo', min: 13000, max: 20000 },
        { label: 'Est. ₹20,000+/mo', min: 20000, max: Infinity },
    ],
    Commercial: [
        { label: 'Est. Under ₹25,000/mo', min: 0, max: 25000 },
        { label: 'Est. ₹25,000 – ₹60,000/mo', min: 25000, max: 60000 },
        { label: 'Est. ₹60,000 – ₹1,20,000/mo', min: 60000, max: 120000 },
        { label: 'Est. ₹1,20,000+/mo', min: 120000, max: Infinity },
    ],
};

export function formatEstimatedRent(min: number, max: number): string {
    return `Est. ₹${min.toLocaleString('en-IN')} – ₹${max.toLocaleString('en-IN')}/mo`;
}

export const INITIAL_ROOMS: RoomListing[] = [
    {
        id: 'ks-101',
        title: 'Sunlit Balcony 1 BHK Near Durgam Cheruvu',
        location: 'Madhapur',
        address: '100 Feet Road, Madhapur, Hyderabad, Telangana',
        tab: 'Rent',
        type: '1 BHK Flat',
        quickTag: 'Luxury',
        image: '/frames/frame_000100.jpg',
        estimatedMin: 23000,
        estimatedMax: 26000,
        estimatedRentLabel: 'Est. ₹23,000 – ₹26,000/mo',
        utilitiesNote: 'Maintenance & Wi-Fi included; owner shares exact rent during flat visit.',
        beds: 1,
        baths: 1,
        sqft: 680,
        rating: 4.9,
        ownerName: 'Srinivas Reddy',
        ownerVerified: true,
        ownerWhatsApp: '919849010101',
        ownerInstagram: 'srinivas.madhapurstays',
        availableFrom: 'Available now',
        highlights: ['Walk to Madhapur Metro', 'Wide balcony', 'Covered parking'],
    },
    {
        id: 'ks-102',
        title: 'Modern Ensuite Studio Near Financial District',
        location: 'Gachibowli',
        address: 'Nanankramguda Main Road, Gachibowli, Hyderabad, Telangana',
        tab: 'Rent',
        type: 'Studio Room',
        quickTag: 'Hotel',
        image: '/frames/frame_000160.jpg',
        estimatedMin: 16000,
        estimatedMax: 19000,
        estimatedRentLabel: 'Est. ₹16,000 – ₹19,000/mo',
        utilitiesNote: 'Water, lift power backup & security included; exact rent shared on visit.',
        beds: 1,
        baths: 1,
        sqft: 460,
        rating: 4.9,
        ownerName: 'Kavitha Rao',
        ownerVerified: true,
        ownerWhatsApp: '919849010102',
        ownerInstagram: 'kavitha.gachibowlihomes',
        availableFrom: '15 Dec',
        highlights: ['24/7 power backup', '5 min to IT hubs', 'Fibre Wi-Fi ready'],
    },
    {
        id: 'ks-103',
        title: 'Spacious 2 BHK Corner Apartment Near Botanical Garden',
        location: 'Kondapur',
        address: 'Kothaguda Cross Road, Kondapur, Hyderabad, Telangana',
        tab: 'Rent',
        type: '2 BHK Flat',
        quickTag: 'Luxury',
        image: '/frames/frame_000050.jpg',
        estimatedMin: 29000,
        estimatedMax: 33000,
        estimatedRentLabel: 'Est. ₹29,000 – ₹33,000/mo',
        utilitiesNote: 'Minimum 11-month agreement; exact rent confirmed by owner during visit.',
        beds: 2,
        baths: 2,
        sqft: 1120,
        rating: 4.8,
        ownerName: 'Rajesh Sharma',
        ownerVerified: true,
        ownerWhatsApp: '919849010103',
        ownerInstagram: 'rajesh.kondapurliving',
        availableFrom: 'Available now',
        highlights: ['East-facing entrance', 'Direct owner lease', 'Gated community'],
    },
    {
        id: 'ks-104',
        title: 'Quiet Garden-View Lodge Room Near KPHB Metro',
        location: 'Kukatpally',
        address: 'KPHB Phase 3, Kukatpally, Hyderabad, Telangana',
        tab: 'Rent',
        type: 'Lodge',
        quickTag: 'Lodge',
        image: '/frames/frame_000290.jpg',
        estimatedMin: 9500,
        estimatedMax: 11500,
        estimatedRentLabel: 'Est. ₹9,500 – ₹11,500/mo',
        utilitiesNote: 'Water, housekeeping & terrace access included; exact rent told on visit.',
        beds: 1,
        baths: 1,
        sqft: 320,
        rating: 4.9,
        ownerName: 'Mahesh Goud',
        ownerVerified: true,
        ownerWhatsApp: '919849010104',
        ownerInstagram: 'mahesh.kphblodge',
        availableFrom: '1 Jan',
        highlights: ['4 min to KPHB Metro', 'Peaceful street', 'Vitrified flooring'],
    },
    {
        id: 'ks-105',
        title: 'Skyline View 2 BHK Near Cyber Towers',
        location: 'Hitech City',
        address: 'Mindspace Road, Hitech City, Hyderabad, Telangana',
        tab: 'Rent',
        type: '2 BHK Flat',
        quickTag: 'Luxury',
        image: '/frames/frame_000448.jpg',
        estimatedMin: 36500,
        estimatedMax: 41500,
        estimatedRentLabel: 'Est. ₹36,500 – ₹41,500/mo',
        utilitiesNote: 'Clubhouse access & covered parking included; exact rent told on flat visit.',
        beds: 2,
        baths: 2,
        sqft: 1240,
        rating: 4.9,
        ownerName: 'Ananya Verma',
        ownerVerified: true,
        ownerWhatsApp: '919849010105',
        ownerInstagram: 'ananya.hitechstays',
        availableFrom: 'Available now',
        highlights: ['24h security', 'Walk to Raidurg Metro', 'Large sliding windows'],
    },
    {
        id: 'ks-106',
        title: 'All-Inclusive Co-living Studio Near Mindspace',
        location: 'Madhapur',
        address: 'Ayyappa Society, Madhapur, Hyderabad, Telangana',
        tab: 'PG/Co-living',
        type: 'Co-living Studio',
        quickTag: 'Lodge',
        image: '/frames/frame_000224.jpg',
        estimatedMin: 12500,
        estimatedMax: 14500,
        estimatedRentLabel: 'Est. ₹12,500 – ₹14,500/mo',
        utilitiesNote: 'Wi-Fi, housekeeping & power backup included; exact rent told on visit.',
        beds: 1,
        baths: 1,
        sqft: 280,
        rating: 4.8,
        ownerName: 'Deepak Nair',
        ownerVerified: true,
        ownerWhatsApp: '919849010106',
        ownerInstagram: 'deepak.hydcoliving',
        availableFrom: 'Available now',
        highlights: ['Housekeeping 3x/week', 'Zero brokerage', '1-month notice'],
    },
    {
        id: 'ks-107',
        title: 'Executive Private PG Room Near Wipro Circle',
        location: 'Gachibowli',
        address: 'TNGOs Colony, Gachibowli, Hyderabad, Telangana',
        tab: 'PG/Co-living',
        type: 'Private Room',
        image: '/frames/frame_000380.jpg',
        estimatedMin: 10000,
        estimatedMax: 12000,
        estimatedRentLabel: 'Est. ₹10,000 – ₹12,000/mo',
        utilitiesNote: 'Homely breakfast & dinner, Wi-Fi & RO water included; exact rent on visit.',
        beds: 1,
        baths: 1,
        sqft: 240,
        rating: 4.9,
        ownerName: 'Lakshmi Narayana',
        ownerVerified: true,
        ownerWhatsApp: '919849010107',
        ownerInstagram: 'lakshmi.gachibowlipg',
        availableFrom: '20 Dec',
        highlights: ['Meals included', 'High-speed Wi-Fi', 'Two-wheeler parking'],
    },
    {
        id: 'ks-108',
        title: 'Bright Family Apartment Near Secunderabad Clock Tower',
        location: 'Secunderabad',
        address: 'SP Road, Secunderabad, Telangana',
        tab: 'Rent',
        type: '2 BHK Flat',
        quickTag: 'Luxury',
        image: '/frames/frame_000001.jpg',
        estimatedMin: 20500,
        estimatedMax: 23500,
        estimatedRentLabel: 'Est. ₹20,500 – ₹23,500/mo',
        utilitiesNote: 'Direct owner rental; 24/7 water supply. Exact rent shared on flat visit.',
        beds: 2,
        baths: 2,
        sqft: 1050,
        rating: 5.0,
        ownerName: 'Prakash Kulkarni',
        ownerVerified: true,
        ownerWhatsApp: '919849010108',
        ownerInstagram: 'prakash.secunderabad',
        availableFrom: 'Available now',
        highlights: ['Near Parade Ground Metro', 'Double door entry', 'Family friendly'],
    },
    {
        id: 'ks-109',
        title: 'Sunlit Studio Office Near Shamshabad Airport Road',
        location: 'Shamshabad',
        address: 'RGIA Approach Road, Shamshabad, Telangana',
        tab: 'Commercial',
        type: 'Office Suite',
        image: '/frames/frame_000100.jpg',
        estimatedMin: 42000,
        estimatedMax: 48000,
        estimatedRentLabel: 'Est. ₹42,000 – ₹48,000/mo',
        utilitiesNote: 'Commercial power line, lift & parking included; exact rent on site visit.',
        beds: 0,
        baths: 2,
        sqft: 1180,
        rating: 4.9,
        ownerName: 'Vikram Reddy',
        ownerVerified: true,
        ownerWhatsApp: '919849010109',
        ownerInstagram: 'vikram.shamshabadspaces',
        availableFrom: 'Immediate',
        highlights: ['12 min to RGIA Airport', 'ORR connectivity', 'Bright corner layout'],
    },
    {
        id: 'ks-110',
        title: 'Boutique Serviced Suite Near Jubilee Hills Checkpost',
        location: 'Jubilee Hills',
        address: 'Road No. 36, Jubilee Hills, Hyderabad, Telangana',
        tab: 'Rent',
        type: 'Hotel',
        quickTag: 'Hotel',
        image: '/frames/frame_000448.jpg',
        estimatedMin: 26000,
        estimatedMax: 30000,
        estimatedRentLabel: 'Est. ₹26,000 – ₹30,000/mo',
        utilitiesNote: 'Linen change, Wi-Fi & housekeeping included; exact rent shared on visit.',
        beds: 1,
        baths: 1,
        sqft: 410,
        rating: 4.9,
        ownerName: 'krishna.stay Hospitality',
        ownerVerified: true,
        ownerWhatsApp: '919849010110',
        ownerInstagram: 'krishna.stay',
        availableFrom: 'Flexible stay',
        highlights: ['Walk to Metro', 'Housekeeping included', 'Direct owner booking'],
    },
];
