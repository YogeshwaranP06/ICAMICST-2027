import React, { useEffect, useRef, useState, useMemo } from 'react';
import { setOptions, importLibrary } from '@googlemaps/js-api-loader';
import {
  MAP_LOCATIONS,
  VenueLocation,
  CONFERENCE_INFO
} from '../data/conferenceData';
import {
  MapPin,
  Navigation,
  Plane,
  Train,
  Bus,
  Building2,
  Landmark,
  Hotel,
  Compass,
  ExternalLink,
  LocateFixed,
  Maximize2,
  Clock,
  Car,
  CheckCircle2,
  Layers,
  Search,
  Sparkles,
  Info
} from 'lucide-react';

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const VenueMap: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<Map<string, google.maps.marker.AdvancedMarkerElement>>(new Map());
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);

  const [mapLoaded, setMapLoaded] = useState<boolean>(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<VenueLocation | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const venueMain = useMemo(
    () => MAP_LOCATIONS.find((loc) => loc.id === 'venue-main') || MAP_LOCATIONS[0],
    []
  );

  // Filtered locations based on category and search query
  const filteredLocations = useMemo(() => {
    return MAP_LOCATIONS.filter((loc) => {
      const matchesCategory =
        activeCategory === 'all' ? true : loc.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === ''
          ? true
          : loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            loc.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
            loc.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Initialize Google Maps
  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim();

    if (!apiKey) {
      setMapError('Google Maps API key is not configured.');
      return;
    }

    setOptions({
      key: apiKey,
      v: 'weekly',
      mapIds: ['DEMO_MAP_ID'],
    });

    let isMounted = true;

    Promise.all([
      importLibrary('maps'),
      importLibrary('marker'),
    ])
      .then(([mapsLib, markerLib]) => {
        if (!isMounted || !mapContainerRef.current) return;

        const { Map } = mapsLib;
        const { AdvancedMarkerElement, PinElement } = markerLib;

        // Create Map instance with DEMO_MAP_ID required for AdvancedMarkerElement
        const map = new Map(mapContainerRef.current, {
          center: { lat: 10.9000, lng: 78.7150 }, // Balanced view of Trichy city and Irungalur venue
          zoom: 11,
          mapId: 'DEMO_MAP_ID',
          internalUsageAttributionIds: ['gmp_git_agentskills_v1'],
          mapTypeControl: true,
          mapTypeControlOptions: {
            position: google.maps.ControlPosition.TOP_RIGHT,
            style: google.maps.MapTypeControlStyle.DROPDOWN_MENU,
          },
          fullscreenControl: true,
          fullscreenControlOptions: {
            position: google.maps.ControlPosition.RIGHT_BOTTOM,
          },
          streetViewControl: false,
          zoomControl: true,
          zoomControlOptions: {
            position: google.maps.ControlPosition.RIGHT_CENTER,
          },
        });

        mapInstanceRef.current = map;
        const infoWindow = new google.maps.InfoWindow();
        infoWindowRef.current = infoWindow;

        // Clear existing markers
        markersRef.current.forEach((marker) => {
          marker.map = null;
        });
        markersRef.current.clear();

        // Create markers for each location
        MAP_LOCATIONS.forEach((loc) => {
          let pinBackground = '#2563eb';
          let pinBorder = '#1d4ed8';
          let pinGlyph = '📍';
          let scale = 1.0;

          if (loc.category === 'venue') {
            pinBackground = '#b45309'; // Amber/Gold
            pinBorder = '#78350f';
            pinGlyph = '★';
            scale = 1.35;
          } else if (loc.category === 'transit') {
            pinBackground = '#0284c7'; // Sky/Blue
            pinBorder = '#0369a1';
            pinGlyph = loc.id.includes('airport') ? '✈' : loc.id.includes('rail') ? '🚆' : '🚌';
            scale = 1.1;
          } else if (loc.category === 'landmark') {
            pinBackground = '#059669'; // Emerald
            pinBorder = '#047857';
            pinGlyph = '🏛';
            scale = 1.1;
          } else if (loc.category === 'hotel') {
            pinBackground = '#7c3aed'; // Purple
            pinBorder = '#6d28d9';
            pinGlyph = '🏨';
            scale = 1.05;
          }

          const pin = new PinElement({
            background: pinBackground,
            borderColor: pinBorder,
            glyphColor: '#ffffff',
            glyph: pinGlyph,
            scale: scale,
          });

          const marker = new AdvancedMarkerElement({
            map: map,
            position: { lat: loc.lat, lng: loc.lng },
            title: loc.name,
            content: pin.element,
          });

          marker.addListener('click', () => {
            handleMarkerClick(loc, marker);
          });

          markersRef.current.set(loc.id, marker);
        });

        setMapLoaded(true);
      })
      .catch((err: unknown) => {
        console.error('Failed to load Google Maps:', err);
        setMapError('Unable to load Google Maps. Please verify your connection.');
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Update marker visibility when filtered locations change
  useEffect(() => {
    if (!mapLoaded || !mapInstanceRef.current) return;

    markersRef.current.forEach((marker, id) => {
      const isVisible = filteredLocations.some((loc) => loc.id === id);
      marker.map = isVisible ? mapInstanceRef.current : null;
    });
  }, [filteredLocations, mapLoaded]);

  // Handle Marker or Card selection
  const handleMarkerClick = (
    loc: VenueLocation,
    markerInstance?: google.maps.marker.AdvancedMarkerElement
  ) => {
    setSelectedLocation(loc);

    if (mapInstanceRef.current && infoWindowRef.current) {
      const targetMarker = markerInstance || markersRef.current.get(loc.id);

      const categoryLabel =
        loc.category === 'venue'
          ? 'Conference Venue'
          : loc.category === 'transit'
          ? 'Transit Hub'
          : loc.category === 'landmark'
          ? 'Cultural Landmark'
          : 'Accommodation';

      const categoryColor =
        loc.category === 'venue'
          ? '#b45309'
          : loc.category === 'transit'
          ? '#0284c7'
          : loc.category === 'landmark'
          ? '#059669'
          : '#7c3aed';

      const isToBeUpdated = loc.locationToBeUpdated || loc.category === 'venue';

      const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=SRM+TRP+Engineering+College,+Irungalur,+Tiruchirappalli&destination=${encodeURIComponent(String(loc.lat))},${encodeURIComponent(String(loc.lng))}`;

      const safeName = escapeHtml(loc.name);
      const safeSubtitle = escapeHtml(loc.subtitle);
      const safeDistance = escapeHtml(loc.distanceFromVenue);
      const safeDriveTime = escapeHtml(loc.driveTime);
      const safeAddress = escapeHtml(loc.address);
      const safeDescription = escapeHtml(loc.description);
      const safeDirectionsUrl = escapeHtml(directionsUrl);

      const actionButtonHtml = isToBeUpdated
        ? `
          <div style="display: flex; align-items: center; justify-content: center; gap: 6px; padding: 8px 12px; background: #fef3c7; color: #92400e; border: 1px solid #fde68a; border-radius: 6px; font-size: 11px; font-weight: 700; text-align: center;">
            <span>📍 Location to be updated</span>
          </div>
        `
        : `
          <a href="${safeDirectionsUrl}" target="_blank" rel="noopener noreferrer" 
             style="display: inline-flex; align-items: center; justify-content: center; width: 100%; gap: 6px; padding: 7px 12px; background: #78350f; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 11px; font-weight: 600; box-shadow: 0 1px 2px rgba(0,0,0,0.1);">
            Get Road Directions via Google Maps ↗
          </a>
        `;

      const contentString = `
        <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 290px; padding: 4px 2px; color: #1c1917;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
            <span style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; background: ${categoryColor}15; color: ${categoryColor}; padding: 2px 8px; border-radius: 9999px; border: 1px solid ${categoryColor}30;">
              ${categoryLabel}
            </span>
            <span style="font-size: 11px; font-weight: 600; color: #78716c;">
              ${safeDistance}
            </span>
          </div>
          <h4 style="margin: 0 0 2px 0; font-size: 14px; font-weight: 700; line-height: 1.3; color: #0c0a09;">
            ${safeName}
          </h4>
          <p style="margin: 0 0 8px 0; font-size: 11px; font-weight: 500; color: #57534e;">
            ${safeSubtitle}
          </p>
          <div style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 6px; padding: 6px 8px; margin-bottom: 8px; font-size: 11px; color: #44403c;">
            <div style="display: flex; align-items: center; gap: 4px; margin-bottom: 3px;">
              <span style="font-weight: 600;">Drive Time:</span> <span>${safeDriveTime}</span>
            </div>
            <div style="color: #78716c; font-size: 10.5px; line-height: 1.3;">
              ${safeAddress}
            </div>
          </div>
          <p style="margin: 0 0 10px 0; font-size: 11px; color: #57534e; line-height: 1.4;">
            ${safeDescription}
          </p>
          ${actionButtonHtml}
        </div>
      `;

      infoWindowRef.current.setContent(contentString);

      if (targetMarker) {
        infoWindowRef.current.open({
          anchor: targetMarker,
          map: mapInstanceRef.current,
        });
      }

      mapInstanceRef.current.panTo({ lat: loc.lat, lng: loc.lng });
      if (mapInstanceRef.current.getZoom()! < 12) {
        mapInstanceRef.current.setZoom(13);
      }
    }
  };

  // Center on conference venue
  const handleResetToVenue = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.panTo({ lat: venueMain.lat, lng: venueMain.lng });
      mapInstanceRef.current.setZoom(14);
      handleMarkerClick(venueMain);
    }
  };

  // Fit all markers in view
  const handleFitAllBounds = () => {
    if (mapInstanceRef.current && typeof google !== 'undefined' && google.maps) {
      const bounds = new google.maps.LatLngBounds();
      filteredLocations.forEach((loc) => {
        bounds.extend({ lat: loc.lat, lng: loc.lng });
      });
      mapInstanceRef.current.fitBounds(bounds, 50);
    }
  };

  return (
    <section className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm space-y-0">
      {/* 1. Header Strip with Venue Info */}
      <div className="p-6 sm:p-8 bg-stone-900 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-950/80 border border-amber-600/40 text-amber-300 text-xs font-semibold rounded-full">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive GIS Venue &amp; Transit Navigator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif-academic font-bold text-white tracking-tight">
            Tiruchirappalli Conference Venue &amp; Regional Map
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 max-w-3xl leading-relaxed">
            Explore the <strong>SRM TRP Engineering College Campus</strong> venue situated on the Chennai–Trichy NH-45 Highway, along with key international transit hubs, cultural heritage landmarks, and recommended partner accommodations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={handleResetToVenue}
            className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-lg transition-colors flex items-center gap-2 shadow-xs cursor-pointer"
          >
            <LocateFixed className="w-4 h-4 text-stone-950" />
            <span>Focus on Campus Venue</span>
          </button>
          <button
            onClick={handleFitAllBounds}
            className="px-3.5 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 font-semibold text-xs rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 text-stone-400" />
            <span>Fit All ({filteredLocations.length})</span>
          </button>
        </div>
      </div>

      {/* 2. Interactive Filter & Search Bar */}
      <div className="p-4 sm:p-5 bg-stone-50 border-b border-stone-200 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {[
            { id: 'all', label: 'All Places', count: MAP_LOCATIONS.length },
            {
              id: 'venue',
              label: 'Conference Venue',
              count: MAP_LOCATIONS.filter((l) => l.category === 'venue').length,
            },
            {
              id: 'transit',
              label: 'Transit Hubs (Air/Rail)',
              count: MAP_LOCATIONS.filter((l) => l.category === 'transit').length,
            },
            {
              id: 'landmark',
              label: 'Historic Landmarks',
              count: MAP_LOCATIONS.filter((l) => l.category === 'landmark').length,
            },
            {
              id: 'hotel',
              label: 'Accommodations',
              count: MAP_LOCATIONS.filter((l) => l.category === 'hotel').length,
            },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                activeCategory === cat.id
                  ? 'bg-amber-900 text-white shadow-xs'
                  : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100 hover:text-stone-900'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeCategory === cat.id
                    ? 'bg-amber-800 text-amber-200'
                    : 'bg-stone-100 text-stone-500'
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search venue or landmark..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-800 focus:border-amber-800"
          />
        </div>
      </div>

      {/* 3. Main Map & Interactive Location Directory Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Interactive Map View */}
        <div className="lg:col-span-8 relative bg-stone-100 min-h-[460px] sm:min-h-[540px] border-b lg:border-b-0 lg:border-r border-stone-200">
          <div ref={mapContainerRef} className="w-full h-full min-h-[460px] sm:min-h-[540px]" />

          {/* Fallback if map fails or API key issue */}
          {mapError && (
            <div className="absolute inset-0 bg-stone-100 flex flex-col z-20">
              <div className="w-full h-full relative">
                <iframe
                  title="SRM TRP Engineering College Campus Map"
                  src="https://maps.google.com/maps?q=SRM+TRP+Engineering+College,+Irungalur,+Tiruchirappalli&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 right-3 sm:right-auto bg-stone-900/90 text-white backdrop-blur-xs p-3 rounded-lg shadow-lg flex items-center justify-between gap-4 text-xs">
                  <div>
                    <p className="font-semibold text-amber-300">SRM TRP Engineering College Campus</p>
                    <p className="text-[11px] text-stone-300">NH-45, Irungalur, Tiruchirappalli, Tamil Nadu 621105</p>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=SRM+TRP+Engineering+College,+Irungalur,+Tiruchirappalli"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-[11px] rounded flex items-center gap-1.5 shrink-0 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Map Legend Overlay */}
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs border border-stone-200 rounded-lg p-2.5 shadow-md z-10 text-[11px] text-stone-700 hidden sm:flex items-center gap-3">
            <span className="font-bold text-stone-900 uppercase tracking-wider text-[10px]">
              Legend:
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-700"></span> Venue
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-600"></span> Transit
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span> Landmark
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span> Hotel
            </span>
          </div>
        </div>

        {/* Right Column: Location Directory & Route Cards */}
        <div className="lg:col-span-4 p-4 sm:p-5 flex flex-col justify-between max-h-[540px] overflow-y-auto space-y-3 bg-stone-50/50">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                Locations ({filteredLocations.length})
              </p>
              <span className="text-[10px] text-stone-400">Click to locate on map</span>
            </div>

            {/* List of locations */}
            <div className="space-y-2">
              {filteredLocations.map((loc) => {
                const isSelected = selectedLocation?.id === loc.id;
                const isVenue = loc.category === 'venue';

                return (
                  <div
                    key={loc.id}
                    onClick={() => handleMarkerClick(loc)}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-amber-50/90 border-amber-500 ring-2 ring-amber-400/20 shadow-xs'
                        : isVenue
                        ? 'bg-amber-50/40 border-amber-200/80 hover:bg-amber-50/80'
                        : 'bg-white border-stone-200 hover:border-stone-300 hover:shadow-2xs'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                            loc.category === 'venue'
                              ? 'bg-amber-900 text-amber-300'
                              : loc.category === 'transit'
                              ? 'bg-sky-100 text-sky-800'
                              : loc.category === 'landmark'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-purple-100 text-purple-800'
                          }`}
                        >
                          {loc.category === 'venue' ? (
                            <MapPin className="w-3.5 h-3.5" />
                          ) : loc.category === 'transit' ? (
                            loc.id.includes('airport') ? (
                              <Plane className="w-3.5 h-3.5" />
                            ) : (
                              <Train className="w-3.5 h-3.5" />
                            )
                          ) : loc.category === 'landmark' ? (
                            <Landmark className="w-3.5 h-3.5" />
                          ) : (
                            <Hotel className="w-3.5 h-3.5" />
                          )}
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-stone-900 leading-snug">
                            {loc.name}
                          </h4>
                          <p className="text-[11px] text-stone-500 leading-tight mt-0.5">
                            {loc.subtitle}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded whitespace-nowrap shrink-0 ${
                          isVenue
                            ? 'bg-amber-200/80 text-amber-900'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {loc.distanceFromVenue}
                      </span>
                    </div>

                    <div className="mt-2 pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                      <span className="flex items-center gap-1">
                        <Car className="w-3 h-3 text-stone-400" />
                        <span>{loc.driveTime}</span>
                      </span>

                      {loc.locationToBeUpdated || loc.category === 'venue' ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          Location to be updated
                        </span>
                      ) : (
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&origin=SRM+TRP+Engineering+College,+Irungalur,+Tiruchirappalli&destination=${loc.lat},${loc.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-amber-800 hover:text-amber-950 font-semibold flex items-center gap-1 text-[11px]"
                        >
                          <span>Directions</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}

              {filteredLocations.length === 0 && (
                <div className="p-6 text-center text-xs text-stone-500 bg-white border border-stone-200 rounded-xl">
                  No places found matching your search.
                </div>
              )}
            </div>
          </div>

          {/* Quick Route Summary Card */}
          <div className="p-3.5 bg-stone-900 text-white rounded-xl space-y-2 mt-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <Navigation className="w-3.5 h-3.5" />
              <span>Campus Transit Guidance</span>
            </div>
            <p className="text-[11px] text-stone-300 leading-relaxed">
              Situated directly on <strong>NH-45 Highway at Irungalur</strong>. Pre-paid airport taxis, Uber, Ola, and direct suburban buses run regularly from Central Bus Stand &amp; Trichy Junction directly to the campus arch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
