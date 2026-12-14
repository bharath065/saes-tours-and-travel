import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  AlertTriangle,
  Bus,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  Download,
  FileText,
  Home,
  Lock,
  RefreshCw,
  Shield,
  UserCheck,
} from 'lucide-react';
import type { BookingRecord, SearchServiceType, TravellerDetail } from '@/types';
import { useBookingsStore } from '@/stores/bookings';
import { downloadBookingDocument } from '@/services/pdf/bookingDocuments';
import { SEO } from '@/components/common/SEO';
import { Badge, BookingStatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatInrExact } from '@/utils/currency';
import { addDaysIso, formatReadableDate } from '@/utils/storage';

const BUS_ROWS = [
  ['A1', 'A2', 'A3', 'A4'],
  ['B1', 'B2', 'B3', 'B4'],
  ['C1', 'C2', 'C3', 'C4'],
];
const UNAVAILABLE_SEATS = ['A3', 'B4'];
const BOARDING_POINTS = ['Koyambedu', 'Vadapalani', 'Tambaram'];
const DIAL_CODES = ['+91', '+971', '+1', '+44', '+65'];

export const BookingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { createBooking, confirmDemoPayment } = useBookingsStore();

  const serviceType = (searchParams.get('type') || 'package') as SearchServiceType | 'package';
  const itemName = searchParams.get('name') || 'Slow Days in Kerala — Boutique Backwaters';
  const baseUnitPrice = Number(searchParams.get('price')) || 34500;
  const route = searchParams.get('route') || 'Kochi → Munnar → Alleppey';
  const travelDate = searchParams.get('date') || addDaysIso(28);
  const returnDate = searchParams.get('returnDate') || undefined;
  const initialPax = Math.max(1, Math.min(6, Number(searchParams.get('travellers')) || 2));
  const payAtProperty = Number(searchParams.get('payAtProperty')) || (serviceType === 'hotels' ? 750 : 0);
  const refundableDiff = Number(searchParams.get('refundableDiff')) || 1800;

  const [stage, setStage] = useState<1 | 2 | 3 | 4>(1);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  // Stage 1: Travellers + Bus options
  const [travellers, setTravellers] = useState<TravellerDetail[]>(() =>
    Array.from({ length: initialPax }, (_, idx) => ({
      fullName: idx === 0 ? 'Aarav Sundaram' : '',
      age: idx === 0 ? 32 : 28,
      gender: idx === 0 ? 'Male' : 'Female',
      email: idx === 0 ? 'demo@saestravels.com' : '',
      phone: idx === 0 ? '9840012345' : '',
      dialCode: '+91',
      passportNumber: '',
    })),
  );
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const [selectedSeats, setSelectedSeats] = useState<string[]>(
    serviceType === 'buses' ? ['A1'] : [],
  );
  const [boardingPoint, setBoardingPoint] = useState<string>(BOARDING_POINTS[0]);

  // Stage 2: Hotel rate & flight fare rules
  const [hotelRateType, setHotelRateType] = useState<'refundable' | 'non-refundable'>('non-refundable');
  const [fareRulesOpen, setFareRulesOpen] = useState(false);

  // Stage 3: Payment & Add-ons
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'Netbanking'>('UPI');
  const [flexAddon, setFlexAddon] = useState(false);
  const [assistAddon, setAssistAddon] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Stage 4: Created Booking
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (stage === 4) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [stage]);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleRecheckQuote = () => {
    setSecondsLeft(15 * 60);
    toast.success('Demo quote timer restarted — illustrative pricing unchanged.');
  };

  // Consistent price calculation
  const hotelUpgradeCost =
    serviceType === 'hotels' && hotelRateType === 'refundable' ? refundableDiff : 0;
  const effectiveUnitPrice = baseUnitPrice + hotelUpgradeCost;
  const passengerTotal = effectiveUnitPrice * travellers.length;
  const serviceFee = Math.round(passengerTotal * 0.02);
  const taxes = Math.round(passengerTotal * 0.05);
  const addonsCost = (flexAddon ? 799 : 0) + (assistAddon ? 499 : 0);
  const totalPayableNow = passengerTotal + serviceFee + taxes + addonsCost;

  const updateTraveller = (idx: number, patch: Partial<TravellerDetail>) => {
    setTravellers((prev) => prev.map((t, i) => (i === idx ? { ...t, ...patch } : t)));
  };

  const toggleBusSeat = (seat: string) => {
    if (UNAVAILABLE_SEATS.includes(seat)) return;
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat],
    );
  };

  const validateStage1 = (): boolean => {
    const errs: Record<string, string> = {};
    travellers.forEach((t, idx) => {
      if (!t.fullName.trim() || t.fullName.trim().length < 2) {
        errs[`name-${idx}`] = 'Full name is required';
      }
      if (!t.age || t.age < 1 || t.age > 120) {
        errs[`age-${idx}`] = 'Enter age between 1 and 120';
      }
      if (idx === 0) {
        if (!t.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.email)) {
          errs['email-0'] = 'Valid primary contact email required';
        }
        if (!t.phone || !/^\d{7,15}$/.test(t.phone.replace(/\s+/g, ''))) {
          errs['phone-0'] = 'Valid 7–15 digit phone number required';
        }
      }
    });

    if (serviceType === 'buses' && selectedSeats.length === 0) {
      errs['bus-seat'] = 'Please select at least one available bus seat';
    }

    setFormErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error('Please fix the highlighted traveller details.');
      return false;
    }
    return true;
  };

  const handleConfirmDemoPayment = async () => {
    if (secondsLeft === 0) {
      toast.error('Demo quote timer expired. Please click Recheck Quote first.');
      return;
    }
    setIsProcessing(true);
    const selectedAddons: string[] = [];
    if (flexAddon) selectedAddons.push('Flex / Change Protection (₹799)');
    if (assistAddon) selectedAddons.push('Travel Assistance (₹499)');

    const pending = createBooking({
      serviceType,
      itemTitle: itemName,
      route,
      travelDate,
      returnDate,
      travellers,
      basePriceInr: passengerTotal,
      serviceFeeInr: serviceFee,
      taxesInr: taxes,
      addonsInr: addonsCost,
      selectedAddons,
      payAtPropertyInr: payAtProperty || undefined,
      totalPayableInr: totalPayableNow,
      paymentMethod,
      selectedSeats: serviceType === 'buses' ? selectedSeats : undefined,
      boardingPoint: serviceType === 'buses' ? boardingPoint : undefined,
      hotelRateType: serviceType === 'hotels' ? hotelRateType : undefined,
    });

    await new Promise((r) => setTimeout(r, 1400));
    const confirmed = confirmDemoPayment(pending.id) || pending;
    setConfirmedBooking(confirmed);
    setIsProcessing(false);
    setStage(4);
    toast.success(`Frontend Demo Booking Confirmed: ${confirmed.reference}`);
  };

  const STEPS = [
    { num: 1, label: 'Traveller Details' },
    { num: 2, label: 'Review' },
    { num: 3, label: 'Payment' },
    { num: 4, label: 'Confirmation' },
  ];

  const inputCls =
    'w-full rounded-xl border border-ivory/15 bg-midnight px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none';

  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO title="Booking Journey (Demo)" path="/booking" />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Top Demo Disclosure + Quote Timer */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold/30 bg-gold/10 px-5 py-3 text-xs">
          <div className="flex items-center gap-2 text-gold">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>
              <strong>Frontend Demo Booking Flow:</strong> No live airline/hotel/bus inventory is held and no real payment is processed.
            </span>
          </div>
          {stage < 4 && (
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-ivory">
                <Clock className="h-3.5 w-3.5 text-gold" />
                Demo Quote Timer: <strong className={secondsLeft === 0 ? 'text-rose-400' : 'text-gold'}>{formatTimer(secondsLeft)}</strong>
              </span>
              <button
                type="button"
                onClick={handleRecheckQuote}
                className="inline-flex items-center gap-1 rounded-full border border-gold/40 px-3 py-1 text-[11px] text-gold hover:bg-gold hover:text-obsidian transition"
              >
                <RefreshCw className="h-3 w-3" /> Recheck Quote
              </button>
            </div>
          )}
        </div>

        {/* 4-Stage Progress Indicator */}
        <nav aria-label="Booking progress" className="mb-8">
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STEPS.map((s) => {
              const active = stage === s.num;
              const done = stage > s.num;
              return (
                <li
                  key={s.num}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-xs transition ${
                    active
                      ? 'border-gold bg-gold/15 text-ivory'
                      : done
                        ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300'
                        : 'border-ivory/10 bg-cinema-card/60 text-muted-grey'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                      active
                        ? 'bg-gold text-obsidian'
                        : done
                          ? 'bg-emerald-400 text-obsidian'
                          : 'bg-midnight text-muted-grey'
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : s.num}
                  </span>
                  <span className="font-medium">{s.label}</span>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Main Stage Area */}
          <div className="lg:col-span-8">
            {/* STAGE 1 — TRAVELLER DETAILS */}
            {stage === 1 && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-ivory/10 bg-cinema-card p-6">
                  <div>
                    <p className="font-tech text-[10px] text-gold">STAGE 1 OF 4</p>
                    <h1 className="mt-1 font-display text-3xl uppercase text-ivory">
                      Traveller Details
                    </h1>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-muted-grey">Passengers:</span>
                    <button
                      type="button"
                      onClick={() =>
                        travellers.length > 1 && setTravellers((prev) => prev.slice(0, -1))
                      }
                      className="h-7 w-7 rounded-full border border-ivory/20 text-ivory hover:border-gold"
                    >
                      -
                    </button>
                    <span className="w-5 text-center font-mono text-gold">{travellers.length}</span>
                    <button
                      type="button"
                      onClick={() =>
                        travellers.length < 6 &&
                        setTravellers((prev) => [
                          ...prev,
                          { fullName: '', age: 25, gender: 'Female', passportNumber: '' },
                        ])
                      }
                      className="h-7 w-7 rounded-full border border-ivory/20 text-ivory hover:border-gold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {travellers.map((t, idx) => (
                  <div
                    key={idx}
                    className="space-y-4 rounded-3xl border border-ivory/10 bg-cinema-card p-6"
                  >
                    <div className="flex items-center gap-2 border-b border-ivory/10 pb-3">
                      <UserCheck className="h-4 w-4 text-gold" />
                      <h2 className="font-display text-xl uppercase text-ivory">
                        Traveller {idx + 1} {idx === 0 ? '(Primary Contact)' : ''}
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="sm:col-span-1">
                        <label htmlFor={`trv-name-${idx}`} className="mb-1 block text-xs text-slate-mist">
                          Full Name *
                        </label>
                        <input
                          id={`trv-name-${idx}`}
                          type="text"
                          value={t.fullName}
                          onChange={(e) => updateTraveller(idx, { fullName: e.target.value })}
                          placeholder="As per Govt ID / Passport"
                          className={inputCls}
                        />
                        {formErrors[`name-${idx}`] && (
                          <p className="mt-1 text-xs text-rose-400">{formErrors[`name-${idx}`]}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor={`trv-age-${idx}`} className="mb-1 block text-xs text-slate-mist">
                          Age *
                        </label>
                        <input
                          id={`trv-age-${idx}`}
                          type="number"
                          min={1}
                          max={120}
                          value={t.age}
                          onChange={(e) => updateTraveller(idx, { age: Number(e.target.value) })}
                          className={inputCls}
                        />
                        {formErrors[`age-${idx}`] && (
                          <p className="mt-1 text-xs text-rose-400">{formErrors[`age-${idx}`]}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor={`trv-gender-${idx}`} className="mb-1 block text-xs text-slate-mist">
                          Gender *
                        </label>
                        <select
                          id={`trv-gender-${idx}`}
                          value={t.gender}
                          onChange={(e) =>
                            updateTraveller(idx, {
                              gender: e.target.value as 'Male' | 'Female' | 'Other',
                            })
                          }
                          className={inputCls}
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    {idx === 0 && (
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="trv-email-0" className="mb-1 block text-xs text-slate-mist">
                            Contact Email *
                          </label>
                          <input
                            id="trv-email-0"
                            type="email"
                            value={t.email || ''}
                            onChange={(e) => updateTraveller(0, { email: e.target.value })}
                            placeholder="you@example.com"
                            className={inputCls}
                          />
                          {formErrors['email-0'] && (
                            <p className="mt-1 text-xs text-rose-400">{formErrors['email-0']}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="trv-phone-0" className="mb-1 block text-xs text-slate-mist">
                            Mobile Phone *
                          </label>
                          <div className="flex gap-2">
                            <select
                              aria-label="Dial code"
                              value={t.dialCode || '+91'}
                              onChange={(e) => updateTraveller(0, { dialCode: e.target.value })}
                              className="w-24 rounded-xl border border-ivory/15 bg-midnight px-2 py-2.5 text-sm text-ivory"
                            >
                              {DIAL_CODES.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                            <input
                              id="trv-phone-0"
                              type="tel"
                              value={t.phone || ''}
                              onChange={(e) => updateTraveller(0, { phone: e.target.value })}
                              placeholder="9840012345"
                              className={inputCls}
                            />
                          </div>
                          {formErrors['phone-0'] && (
                            <p className="mt-1 text-xs text-rose-400">{formErrors['phone-0']}</p>
                          )}
                        </div>
                      </div>
                    )}

                    <div>
                      <label htmlFor={`trv-pass-${idx}`} className="mb-1 block text-xs text-muted-grey">
                        Passport Number (Optional — for International Trips)
                      </label>
                      <input
                        id={`trv-pass-${idx}`}
                        type="text"
                        value={t.passportNumber || ''}
                        onChange={(e) => updateTraveller(idx, { passportNumber: e.target.value })}
                        placeholder="Optional demo field"
                        className={inputCls}
                      />
                    </div>
                  </div>
                ))}

                {/* Bus-specific Seat Map & Boarding Point */}
                {serviceType === 'buses' && (
                  <div className="rounded-3xl border border-gold/30 bg-cinema-card p-6">
                    <div className="flex items-center gap-2">
                      <Bus className="h-5 w-5 text-gold" />
                      <h2 className="font-display text-2xl uppercase text-ivory">
                        Select Bus Seats &amp; Boarding Point
                      </h2>
                    </div>
                    <p className="mt-1 text-xs text-muted-grey">
                      Sample seat layout (A3 &amp; B4 marked unavailable). Selected seats persist into your demo booking record.
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="rounded-2xl border border-ivory/10 bg-midnight p-4">
                        <div className="mb-3 flex justify-between text-[11px] text-muted-grey">
                          <span>Available</span>
                          <span className="text-gold">Selected: {selectedSeats.join(', ') || 'None'}</span>
                        </div>
                        <div className="space-y-2.5">
                          {BUS_ROWS.map((row, rIdx) => (
                            <div key={rIdx} className="grid grid-cols-4 gap-2.5">
                              {row.map((seat) => {
                                const unavailable = UNAVAILABLE_SEATS.includes(seat);
                                const selected = selectedSeats.includes(seat);
                                return (
                                  <button
                                    key={seat}
                                    type="button"
                                    disabled={unavailable}
                                    onClick={() => toggleBusSeat(seat)}
                                    className={`rounded-xl py-2.5 font-mono text-xs font-semibold transition ${
                                      unavailable
                                        ? 'cursor-not-allowed bg-ivory/5 text-muted-grey/40 line-through'
                                        : selected
                                          ? 'bg-gold text-obsidian shadow-gold-glow'
                                          : 'border border-ivory/20 bg-cinema-card text-ivory hover:border-gold'
                                    }`}
                                  >
                                    {seat}
                                  </button>
                                );
                              })}
                            </div>
                          ))}
                        </div>
                        {formErrors['bus-seat'] && (
                          <p className="mt-2 text-xs text-rose-400">{formErrors['bus-seat']}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="bus-boarding" className="mb-2 block font-tech text-[10px] text-gold">
                          Boarding Point *
                        </label>
                        <select
                          id="bus-boarding"
                          value={boardingPoint}
                          onChange={(e) => setBoardingPoint(e.target.value)}
                          className={inputCls}
                        >
                          {BOARDING_POINTS.map((bp) => (
                            <option key={bp} value={bp}>
                              {bp}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-end">
                  <Button
                    size="lg"
                    onClick={() => {
                      if (validateStage1()) setStage(2);
                    }}
                  >
                    Continue to Review →
                  </Button>
                </div>
              </div>
            )}

            {/* STAGE 2 — REVIEW */}
            {stage === 2 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between rounded-3xl border border-ivory/10 bg-cinema-card p-6">
                  <div>
                    <p className="font-tech text-[10px] text-gold">STAGE 2 OF 4</p>
                    <h1 className="mt-1 font-display text-3xl uppercase text-ivory">
                      Review Your Demo Booking
                    </h1>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setStage(1)}>
                    Edit Details
                  </Button>
                </div>

                <div className="rounded-3xl border border-ivory/10 bg-cinema-card p-6 space-y-4">
                  <h2 className="font-display text-xl uppercase text-gold">{itemName}</h2>
                  <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <span className="text-muted-grey">Route / Location: </span>
                      <strong className="text-ivory">{route}</strong>
                    </div>
                    <div>
                      <span className="text-muted-grey">Travel Date: </span>
                      <strong className="text-ivory">
                        {formatReadableDate(travelDate)}
                        {returnDate ? ` → ${formatReadableDate(returnDate)}` : ''}
                      </strong>
                    </div>
                    {serviceType === 'buses' && (
                      <>
                        <div>
                          <span className="text-muted-grey">Selected Seats: </span>
                          <strong className="text-gold">{selectedSeats.join(', ')}</strong>
                        </div>
                        <div>
                          <span className="text-muted-grey">Boarding Point: </span>
                          <strong className="text-ivory">{boardingPoint}</strong>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="border-t border-ivory/10 pt-4">
                    <h3 className="font-tech text-[10px] text-gold">Travellers ({travellers.length})</h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-mist">
                      {travellers.map((t, i) => (
                        <li key={i}>
                          {i + 1}. <strong className="text-ivory">{t.fullName}</strong> ({t.gender}, Age{' '}
                          {t.age})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Hotel Rate Policy Selection (updates price visibly) */}
                {serviceType === 'hotels' && (
                  <div className="rounded-3xl border border-ivory/10 bg-cinema-card p-6">
                    <h3 className="font-display text-xl uppercase text-ivory">
                      Select Hotel Cancellation Policy
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setHotelRateType('non-refundable')}
                        className={`rounded-2xl border p-4 text-left transition ${
                          hotelRateType === 'non-refundable'
                            ? 'border-gold bg-gold/15'
                            : 'border-ivory/15 bg-midnight'
                        }`}
                      >
                        <div className="font-semibold text-ivory">Non-Refundable Saver Rate</div>
                        <p className="mt-1 text-xs text-muted-grey">Base nightly tariff</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setHotelRateType('refundable')}
                        className={`rounded-2xl border p-4 text-left transition ${
                          hotelRateType === 'refundable'
                            ? 'border-gold bg-gold/15'
                            : 'border-ivory/15 bg-midnight'
                        }`}
                      >
                        <div className="font-semibold text-ivory">
                          Refundable Flexible Rate (+{formatInrExact(refundableDiff)})
                        </div>
                        <p className="mt-1 text-xs text-muted-grey">
                          Free cancellation demo option until 48h prior
                        </p>
                      </button>
                    </div>
                  </div>
                )}

                {/* Flight Fare Rules Collapsible */}
                {serviceType === 'flights' && (
                  <div className="overflow-hidden rounded-3xl border border-ivory/10 bg-cinema-card">
                    <button
                      type="button"
                      aria-expanded={fareRulesOpen}
                      onClick={() => setFareRulesOpen((v) => !v)}
                      className="flex w-full items-center justify-between px-6 py-4 text-left font-display text-lg uppercase text-ivory"
                    >
                      <span>Illustrative Flight Fare Rules</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${fareRulesOpen ? 'rotate-180 text-gold' : ''}`}
                      />
                    </button>
                    {fareRulesOpen && (
                      <div className="border-t border-ivory/10 px-6 py-4 text-xs leading-relaxed text-slate-mist space-y-1.5">
                        <p>• Baggage: 15–30 kg check-in + 7 kg cabin depending on sample carrier.</p>
                        <p>• Sample rebooking fee: ₹2,750 + fare difference (demonstration terms).</p>
                        <p>• Always confirm live airline tariff rules prior to external ticketing.</p>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStage(1)}>
                    ← Back
                  </Button>
                  <Button size="lg" onClick={() => setStage(3)}>
                    Proceed to Payment (Demo) →
                  </Button>
                </div>
              </div>
            )}

            {/* STAGE 3 — PAYMENT */}
            {stage === 3 && (
              <div className="space-y-6">
                <div className="rounded-3xl border border-ivory/10 bg-cinema-card p-6">
                  <p className="font-tech text-[10px] text-gold">STAGE 3 OF 4</p>
                  <h1 className="mt-1 font-display text-3xl uppercase text-ivory">
                    Payment Demonstration
                  </h1>
                  <p className="mt-2 text-xs text-muted-grey">
                    Simulated payment selector — no card, UPI, or bank transaction is executed.
                  </p>
                </div>

                {/* Add-ons */}
                <div className="rounded-3xl border border-ivory/10 bg-cinema-card p-6 space-y-3">
                  <h2 className="font-display text-xl uppercase text-ivory">Optional Add-Ons</h2>

                  <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-ivory/15 bg-midnight p-4">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={flexAddon}
                        onChange={(e) => setFlexAddon(e.target.checked)}
                        className="h-4 w-4 accent-gold"
                      />
                      <div>
                        <div className="text-sm font-medium text-ivory">Flex / Change Protection</div>
                        <div className="text-xs text-muted-grey">One-time date modification waiver (Demo)</div>
                      </div>
                    </div>
                    <span className="font-mono text-sm text-gold">+₹799</span>
                  </label>

                  <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-ivory/15 bg-midnight p-4">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={assistAddon}
                        onChange={(e) => setAssistAddon(e.target.checked)}
                        className="h-4 w-4 accent-gold"
                      />
                      <div>
                        <div className="text-sm font-medium text-ivory">24×7 Travel Assistance</div>
                        <div className="text-xs text-muted-grey">Priority itinerary support &amp; baggage delay aid (Demo)</div>
                      </div>
                    </div>
                    <span className="font-mono text-sm text-gold">+₹499</span>
                  </label>
                </div>

                {/* Payment Method */}
                <div className="rounded-3xl border border-ivory/10 bg-cinema-card p-6">
                  <h2 className="font-display text-xl uppercase text-ivory">
                    Select Payment Method (Demo)
                  </h2>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {(['UPI', 'Card', 'Netbanking'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setPaymentMethod(m)}
                        className={`flex items-center justify-center gap-2 rounded-2xl border py-4 text-sm font-medium transition ${
                          paymentMethod === m
                            ? 'border-gold bg-gold text-obsidian shadow-gold-glow'
                            : 'border-ivory/15 bg-midnight text-ivory hover:border-gold/50'
                        }`}
                      >
                        <CreditCard className="h-4 w-4" />
                        <span>{m}</span>
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-2 rounded-2xl border border-ivory/10 bg-midnight/70 p-4 text-xs text-slate-mist">
                    <Shield className="h-4 w-4 shrink-0 text-gold" />
                    <span>
                      Demo UI Security Notice: Simulates a local payment step and saves your demonstration booking to browser storage (`saes-demo-bookings`).
                    </span>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStage(2)}>
                    ← Back
                  </Button>
                  <Button
                    size="lg"
                    loading={isProcessing}
                    disabled={secondsLeft === 0}
                    icon={<Lock className="h-4 w-4" />}
                    onClick={handleConfirmDemoPayment}
                  >
                    Complete Demo Payment ({formatInrExact(totalPayableNow)})
                  </Button>
                </div>
              </div>
            )}

            {/* STAGE 4 — CONFIRMATION */}
            {stage === 4 && confirmedBooking && (
              <div className="rounded-3xl border border-gold/40 bg-cinema-card p-8 shadow-cinema">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/10 pb-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div>
                      <p className="font-tech text-[10px] text-gold">FRONTEND DEMO CONFIRMATION</p>
                      <h1 className="font-display text-3xl uppercase text-ivory">
                        Demo Booking Recorded
                      </h1>
                    </div>
                  </div>
                  <BookingStatusBadge status={confirmedBooking.status} />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-ivory/10 bg-midnight p-5 text-sm sm:grid-cols-2">
                  <div>
                    <span className="block text-xs text-muted-grey">Demo Reference</span>
                    <span className="font-mono text-lg font-bold text-gold">
                      {confirmedBooking.reference}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-muted-grey">Payment Demonstration</span>
                    <span className="font-semibold text-emerald-300">
                      {confirmedBooking.paymentStatus} via {confirmedBooking.paymentMethod}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-muted-grey">Item &amp; Route</span>
                    <span className="text-ivory">{confirmedBooking.itemTitle}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-muted-grey">Travel Date &amp; Pax</span>
                    <span className="text-ivory">
                      {formatReadableDate(confirmedBooking.travelDate)} • {confirmedBooking.passengerCount} Traveller(s)
                    </span>
                  </div>
                  {confirmedBooking.selectedSeats && confirmedBooking.selectedSeats.length > 0 && (
                    <div>
                      <span className="block text-xs text-muted-grey">Bus Seats &amp; Boarding</span>
                      <span className="text-gold">
                        {confirmedBooking.selectedSeats.join(', ')} ({confirmedBooking.boardingPoint})
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-5 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-xs text-amber-200">
                  Disclaimer: This is a local browser demonstration confirmation, NOT a supplier-issued PNR, hotel confirmation, or payment receipt.
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    icon={<Download className="h-4 w-4" />}
                    onClick={() => {
                      const docKind =
                        confirmedBooking.serviceType === 'flights' ||
                        confirmedBooking.serviceType === 'trains' ||
                        confirmedBooking.serviceType === 'buses'
                          ? 'ticket'
                          : 'voucher';
                      const file = downloadBookingDocument(confirmedBooking, docKind);
                      toast.success(`Generated ${file}`);
                    }}
                  >
                    Download Demo Document
                  </Button>
                  <Button
                    variant="secondary"
                    icon={<FileText className="h-4 w-4" />}
                    onClick={() => {
                      const file = downloadBookingDocument(confirmedBooking, 'invoice');
                      toast.success(`Generated ${file}`);
                    }}
                  >
                    Download Demo Invoice
                  </Button>
                  <Link to="/dashboard/bookings">
                    <Button variant="outline">Go to My Bookings</Button>
                  </Link>
                  <Button
                    variant="ghost"
                    icon={<Home className="h-4 w-4" />}
                    onClick={() => navigate('/')}
                  >
                    Return Home
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Fare Breakdown Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-ivory/12 bg-cinema-card p-6 shadow-cinema">
              <Badge variant="gold">{serviceType.toUpperCase()}</Badge>
              <h2 className="mt-3 font-display text-2xl uppercase text-ivory">{itemName}</h2>
              <p className="mt-1 text-xs text-muted-grey">{route}</p>
              <p className="mt-1 text-xs text-gold">
                {formatReadableDate(travelDate)} • {travellers.length} Traveller(s)
              </p>

              <dl className="mt-6 space-y-3 border-t border-ivory/10 pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-grey">
                    Base ({formatInrExact(effectiveUnitPrice)} × {travellers.length})
                  </dt>
                  <dd className="font-mono text-ivory">{formatInrExact(passengerTotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-grey">Service Fee (2%)</dt>
                  <dd className="font-mono text-ivory">{formatInrExact(serviceFee)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-grey">Estimated Taxes (5%)</dt>
                  <dd className="font-mono text-ivory">{formatInrExact(taxes)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-grey">Add-ons</dt>
                  <dd className="font-mono text-ivory">{formatInrExact(addonsCost)}</dd>
                </div>

                <div className="flex justify-between border-t border-ivory/15 pt-3 text-base font-bold">
                  <dt className="text-ivory">Total Payable Now (Demo)</dt>
                  <dd className="font-mono text-gold">{formatInrExact(totalPayableNow)}</dd>
                </div>

                {payAtProperty > 0 && (
                  <div className="flex justify-between rounded-xl bg-midnight p-3 text-xs">
                    <dt className="text-muted-grey">Payable at Property (Excluded)</dt>
                    <dd className="font-mono text-amber-300">{formatInrExact(payAtProperty)}</dd>
                  </div>
                )}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
