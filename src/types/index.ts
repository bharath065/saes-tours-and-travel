export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'AED' | 'SGD';
export type LanguageCode = 'en' | 'ta' | 'hi' | 'ml' | 'te';
export type UserRole = 'customer' | 'agent' | 'admin';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  city?: string;
  role: UserRole;
  agentId?: string;
  agencyName?: string;
  preferences?: string[];
}

export type PackageCategory =
  | 'domestic'
  | 'international'
  | 'honeymoon'
  | 'family'
  | 'educational'
  | 'cruise'
  | 'spiritual'
  | 'luxury'
  | 'corporate'
  | 'wedding'
  | 'europe'
  | 'customised';

export type ExperienceCategory =
  | 'mountain-adventures'
  | 'beach-escapes'
  | 'cultural-journeys'
  | 'wildlife-safaris'
  | 'desert-expeditions'
  | 'luxury-retreats'
  | 'romantic-getaways'
  | 'adventure-activities';

export type Continent =
  | 'Asia'
  | 'Europe'
  | 'Middle East'
  | 'Africa'
  | 'North America'
  | 'South America'
  | 'Oceania';

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: string;
  continent: Continent;
  isDomestic: boolean;
  featured: boolean;
  heroImage: string;
  gallery: string[];
  tagline: string;
  description: string;
  bestTime: string;
  currency: string;
  language: string;
  timezone: string;
  packageCount: number;
  popularPlaces: string[];
  thingsToDo: string[];
  coordinates: [number, number]; // [lat, lng]
}

export interface ItineraryDay {
  day: number;
  title: string;
  destination: string;
  description: string;
  activities: string[];
  meals: string[];
  accommodation: string;
  notes?: string;
}

export interface TravelPackage {
  id: string;
  slug: string;
  title: string;
  destination: string;
  destinationSlug: string;
  country: string;
  category: PackageCategory;
  experienceType: ExperienceCategory;
  durationDays: number;
  durationNights: number;
  durationLabel: string;
  priceInr: number;
  originalPriceInr?: number;
  rating: number;
  reviewCount: number;
  trending: boolean;
  featured: boolean;
  coverImage: string;
  gallery: string[];
  overview: string;
  highlights: string[];
  accommodation: string;
  transportation: string;
  groupSizeMin: number;
  groupSizeMax: number;
  languages: string[];
  departureCities: string[];
  tags: string[];
  inclusions: string[];
  exclusions: string[];
  importantNotes: string[];
  itinerary: ItineraryDay[];
}

export interface GroupDeparture {
  id: string;
  packageId: string;
  packageSlug: string;
  title: string;
  destination: string;
  departureDate: string; // ISO future-relative
  departureCity: string;
  days: number;
  nights: number;
  seatCapacity: number;
  seatsUsed: number;
  priceInr: number;
  image: string;
  highlights: string[];
}

export type SearchServiceType =
  | 'flights'
  | 'hotels'
  | 'packages'
  | 'trains'
  | 'buses'
  | 'cruises'
  | 'group-tours';

export interface FlightResult {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  durationLabel: string;
  stops: number;
  priceInr: number;
  rating: number;
  cabinClass: string;
  fareRules: string[];
}

export interface HotelResult {
  id: string;
  name: string;
  location: string;
  stars: number;
  rating: number;
  reviewCount: number;
  pricePerNightInr: number;
  amenities: string[];
  image: string;
  refundableDiffInr: number;
  payAtPropertyInr: number;
}

export interface TrainResult {
  id: string;
  name: string;
  number: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  durationLabel: string;
  classes: string[];
  priceInr: number;
  rating: number;
}

export interface BusResult {
  id: string;
  operator: string;
  busType: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  durationLabel: string;
  amenities: string[];
  priceInr: number;
  rating: number;
}

export interface CruiseResult {
  id: string;
  cruiseLine: string;
  shipName: string;
  itineraryTitle: string;
  fromPort: string;
  portsOfCall: string[];
  durationNights: number;
  durationMinutes: number;
  durationLabel: string;
  cabinType: string;
  priceInr: number;
  rating: number;
  image: string;
}

export type BookingStatus =
  | 'pending-quote'
  | 'awaiting-payment'
  | 'payment-verified'
  | 'booking-processing'
  | 'confirmed'
  | 'completed'
  | 'cancelled'
  | 'cancellation-requested'
  | 'refund-pending'
  | 'payment-failed'
  | 'supplier-failed'
  | 'recovery-required';

export interface TravellerDetail {
  fullName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  email?: string;
  phone?: string;
  dialCode?: string;
  passportNumber?: string;
}

export interface BookingRecord {
  id: string;
  reference: string;
  serviceType: SearchServiceType | 'package';
  itemTitle: string;
  route: string;
  travelDate: string;
  returnDate?: string;
  travellers: TravellerDetail[];
  passengerCount: number;
  basePriceInr: number;
  serviceFeeInr: number;
  taxesInr: number;
  addonsInr: number;
  selectedAddons: string[];
  payAtPropertyInr?: number;
  totalPayableInr: number;
  paymentMethod?: 'UPI' | 'Card' | 'Netbanking';
  paymentStatus: 'Pending' | 'Verified (Demo)' | 'Failed (Demo)' | 'Refund Pending (Demo)';
  supplierName: string;
  supplierStatus: string;
  status: BookingStatus;
  createdAt: string;
  selectedSeats?: string[];
  boardingPoint?: string;
  hotelRateType?: 'refundable' | 'non-refundable';
  channel?: 'Website' | 'B2B' | 'Phone/Walk-in';
  customerEmail?: string;
  customerName?: string;
  recoveryReason?: string;
  recoveryOwner?: string;
  recoveryAge?: string;
}

export interface OfferCampaign {
  id: string;
  title: string;
  code: string;
  category: string;
  discountType: 'percent' | 'flat';
  discountValue: number;
  discountLabel: string;
  description: string;
  validUntil: string; // future-relative ISO
  terms: string[];
  image: string;
  active: boolean;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  excerpt: string;
  content: string[];
  tags: string[];
  featured?: boolean;
  status: 'published' | 'draft';
}

export interface VisaInfo {
  id: string;
  country: string;
  flag: string;
  region: string;
  visaType: string;
  processingTime: string;
  validity: string;
  feeInr: string;
  documents: string[];
  notes: string;
}

export interface ForexRate {
  code: string;
  name: string;
  symbol: string;
  buyRateInr: number;
  sellRateInr: number;
}

export interface EnquiryRecord {
  id: string;
  reference: string;
  fullName: string;
  city: string;
  email: string;
  dialCode: string;
  phone: string;
  whatsappSame: boolean;
  whatsappNumber?: string;
  destination: string;
  packageTitle?: string;
  travelDate: string;
  flexibleDates: boolean;
  adults: number;
  children: number;
  vacationType: string;
  budget: string;
  departureCity: string;
  specialRequirements?: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  assignedAgent: string;
  createdAt: string;
  internalNotes: string[];
}

export interface MarkupRule {
  id: string;
  category: string;
  method: 'percentage' | 'fixed';
  amount: number;
  enabled: boolean;
}

export interface SubAgent {
  id: string;
  agencyName: string;
  contactName: string;
  email: string;
  phone: string;
  status: 'Active' | 'Pending' | 'Inactive';
  bookingsCount: number;
  joinedDate: string;
}

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  bookingCount: number;
  status: 'Active' | 'Suspended';
  joinDate: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  category: string;
  dimensions: string;
  addedAt: string;
}

export interface WebsitePageRecord {
  id: string;
  title: string;
  route: string;
  summary: string;
  status: 'published' | 'draft';
  updatedAt: string;
}
