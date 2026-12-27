import React from 'react';
import { TRAVEL_INFO, CONFERENCE_INFO } from '../data/conferenceData';
import { VenueMap } from './VenueMap';
import { Plane, Train, Bus, MapPin, Building, Hotel, Compass, Sun, ShieldAlert, ExternalLink, Calendar } from 'lucide-react';

export const TravelView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-16">
      {/* Header */}
      <div className="border-b border-stone-200 pb-8">
        <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">
          Logistics, Accommodations & Tourism Guide
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif-academic font-bold text-stone-900 leading-tight">
          Plan Your Travel to Tiruchirappalli
        </h1>
        <p className="text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
          Comprehensive travel logistics, air/rail transit connections, recommended hotel options, and cultural attractions for national and international delegates attending ICAMICST 2027.
        </p>
      </div>

      {/* 1. Discover Tiruchirappalli Overview */}
      <section className="bg-white border border-stone-200 rounded-lg overflow-hidden shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
              The Host City
            </span>
            <h2 className="text-2xl font-serif-academic font-bold text-stone-900">
              Discover Tiruchirappalli (Trichy)
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              {TRAVEL_INFO.description}
            </p>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              Trichy stands as a vital bridge between centuries of dynastic Chola and Nayak architecture and modern technological manufacturing hubs—hosting BHEL, HAPP, leading software tech parks, and elite educational institutes like NIT Trichy.
            </p>

            <div className="p-3 bg-amber-50/70 border border-amber-200 rounded text-xs text-amber-950 flex items-start gap-2">
              <Sun className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <div>
                <strong>Climate & Attire in February:</strong> {TRAVEL_INFO.weatherNote}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px]">
            <img
              src={CONFERENCE_INFO.trichyLandmarkImage}
              alt="Rockfort Temple Tiruchirappalli"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex items-end p-4">
              <p className="text-xs text-white font-serif-academic italic">
                Historic Rockfort hillock and Kaveri riverbank
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How to Reach Tiruchirappalli (Airport, Railway, Road) */}
      <section className="space-y-6">
        <div className="border-b border-stone-200 pb-3">
          <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-1">
            Transit Connectivity
          </p>
          <h2 className="text-2xl font-serif-academic font-bold text-stone-900">
            How to Reach Tiruchirappalli
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Air */}
          <div className="p-6 bg-white border border-stone-200 rounded-lg space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded bg-amber-50 text-amber-800 flex items-center justify-center">
                <Plane className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-stone-900">
                By Air (TRZ International)
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Tiruchirappalli International Airport (TRZ) connects directly to Singapore, Kuala Lumpur, Dubai, Sharjah, Colombo, and Kuwait. Frequent domestic hops link Chennai, Bengaluru, Mumbai, and Delhi.
              </p>
            </div>
            <div className="pt-3 border-t border-stone-100 text-[11px] text-stone-500 font-tabular">
              Distance to Campus: <strong>41 min (27 km) taxi / drive</strong>
            </div>
          </div>

          {/* Railway */}
          <div className="p-6 bg-white border border-stone-200 rounded-lg space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded bg-amber-50 text-amber-800 flex items-center justify-center">
                <Train className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-stone-900">
                By Rail (Tiruchirappalli Junction)
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                TPJ Junction is an A1-class railway hub connected by Vande Bharat, Tejas, and Shatabdi Express to Chennai (4 hrs), Bengaluru, Madurai, Coimbatore, and Kochi.
              </p>
            </div>
            <div className="pt-3 border-t border-stone-100 text-[11px] text-stone-500 font-tabular">
              Distance to Campus: <strong>39 min (26 km) drive / taxi</strong>
            </div>
          </div>

          {/* Road */}
          <div className="p-6 bg-white border border-stone-200 rounded-lg space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded bg-amber-50 text-amber-800 flex items-center justify-center">
                <Bus className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-stone-900">
                By Road (NH-45 Highway)
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Situated directly on the Tiruchirappalli–Chennai NH-45 Highway at Irungalur. Express buses between Chennai/Villupuram and Tiruchirappalli/Madurai drop passengers right at the SRM TRP campus entrance.
              </p>
            </div>
            <div className="pt-3 border-t border-stone-100 text-[11px] text-stone-500 font-tabular">
              Central Bus Stand: <strong>40 min (29 km) to Campus</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Regional & Venue Google Map */}
      <VenueMap />

      {/* 4. Venue Information */}
      <section className="bg-stone-50 border border-stone-200 rounded-lg p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-stone-900">
          <MapPin className="w-5 h-5 text-amber-800" />
          <h2 className="text-xl font-serif-academic font-bold">Conference Venue Campus · To Be Updated Soon</h2>
        </div>
        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
          The conference will take place at the <strong>SRM TRP Engineering College Campus</strong>, NH-45, Irungalur, Tiruchirappalli, Tamil Nadu. Specific auditorium names, presentation halls, and seminar room designations will be officially updated and announced soon.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
          <div className="p-4 bg-white border border-stone-200 rounded">
            <p className="font-bold text-stone-900">Venue & Halls</p>
            <p className="text-stone-500 mt-1">Specific hall and auditorium allocations will be updated soon after confirmation.</p>
          </div>
          <div className="p-4 bg-white border border-stone-200 rounded">
            <p className="font-bold text-stone-900">High-Speed Connectivity</p>
            <p className="text-stone-500 mt-1">Dedicated Wi-Fi access passes provided to all registered delegates with gigabit fiber backbone.</p>
          </div>
          <div className="p-4 bg-white border border-stone-200 rounded">
            <p className="font-bold text-stone-900">Delegate Shuttle Desk</p>
            <p className="text-stone-500 mt-1">Complimentary morning and evening scheduled shuttles between partner hotels and the venue.</p>
          </div>
        </div>
      </section>

      {/* 4. Recommended Accommodation & Hotels */}
      <section className="space-y-6">
        <div className="border-b border-stone-200 pb-3 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-1">
              Stay Options
            </p>
            <h2 className="text-2xl font-serif-academic font-bold text-stone-900">
              Recommended Hotels & Accommodations
            </h2>
          </div>
          <span className="text-xs text-stone-500 hidden sm:inline">Special rates for ICAMICST delegates</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRAVEL_INFO.hotels.map((hotel, idx) => (
            <div
              key={idx}
              className="p-6 bg-white border border-stone-200 rounded-lg hover:border-amber-400 transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-900 bg-amber-50 px-2 py-0.5 rounded">
                    {hotel.rating}
                  </span>
                  <span className="text-stone-500">{hotel.distance}</span>
                </div>

                <h3 className="text-base font-serif-academic font-bold text-stone-900">
                  {hotel.name}
                </h3>

                <p className="text-xs font-tabular font-semibold text-stone-800">
                  Tariff: {hotel.priceRange}
                </p>

                <p className="text-xs text-stone-600 leading-relaxed">
                  {hotel.features}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                <span className="text-[11px] text-amber-800 font-medium">
                  {hotel.bookingTip}
                </span>
                <button
                  onClick={() => alert(`Hotel coordination desk assistance requested for ${hotel.name}. Please contact travel.icamicst2027@institute.ac.in.`)}
                  className="px-3 py-1 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded font-semibold text-[11px] cursor-pointer"
                >
                  Inquire
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Local Sightseeing & Cultural Heritage */}
      <section className="space-y-6">
        <div className="border-b border-stone-200 pb-3">
          <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-1">
            Tourism & Excursions
          </p>
          <h2 className="text-2xl font-serif-academic font-bold text-stone-900">
            Places to Visit in Tiruchirappalli
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TRAVEL_INFO.attractions.map((attraction, idx) => (
            <div key={idx} className="p-5 bg-white border border-stone-200 rounded-lg space-y-1.5">
              <h3 className="text-sm font-bold text-stone-900">
                0{idx + 1}. {attraction.name}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                {attraction.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Useful Information for International Delegates */}
      <section className="bg-stone-900 text-white rounded-lg p-6 sm:p-8 space-y-4">
        <h3 className="text-base font-cinzel font-bold text-amber-300">
          Useful Information for International Delegates
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-stone-300">
          <div className="p-3 bg-stone-950 rounded border border-stone-800 space-y-1">
            <p className="font-semibold text-white">Conference Visa Support</p>
            <p className="text-stone-400">Formal invitation letters with MEA / MHA political clearance issued upon registration.</p>
          </div>
          <div className="p-3 bg-stone-950 rounded border border-stone-800 space-y-1">
            <p className="font-semibold text-white">Currency & Banking</p>
            <p className="text-stone-400">Indian Rupee (INR ₹). International credit cards (Visa/Mastercard) and ATMs widely accessible.</p>
          </div>
          <div className="p-3 bg-stone-950 rounded border border-stone-800 space-y-1">
            <p className="font-semibold text-white">Electricity & Power</p>
            <p className="text-stone-400">230V, 50Hz. Standard Type C, D, and M three-pin sockets. Universal adapters available at desk.</p>
          </div>
          <div className="p-3 bg-stone-950 rounded border border-stone-800 space-y-1">
            <p className="font-semibold text-white">Emergency Assistance</p>
            <p className="text-stone-400">24/7 delegate helpline: +91 94432 18902. On-campus medical health center with doctor on call.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
