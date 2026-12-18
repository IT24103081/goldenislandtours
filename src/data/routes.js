// Route stops, centres and zooms for every route map, copied from the original js/script.js.

const toursRouteStops = [
  { day: 'DAY 01', name: 'Galle', lat: 6.0535, lng: 80.221 },
  { day: 'DAY 02', name: 'Udawalawe', lat: 6.4746, lng: 80.8883 },
  { day: 'DAY 03', name: 'Yala', lat: 6.3723, lng: 81.5185 },
  { day: 'DAY 04', name: 'Arugam Bay', lat: 6.8404, lng: 81.8368 },
  { day: 'DAY 05', name: 'Polonnaruwa', lat: 7.9403, lng: 81.0188 },
  { day: 'DAY 06', name: 'Habarana', lat: 8.0343, lng: 80.7505 },
  { day: 'DAY 07', name: 'Sigiriya & Dambulla', lat: 7.916, lng: 80.706 },
  { day: 'DAY 08', name: 'Anuradhapura', lat: 8.3114, lng: 80.4037 },
  { day: 'DAY 09', name: 'Kandy', lat: 7.2906, lng: 80.6337 },
  { day: 'DAY 10', name: 'Nuwara Eliya', lat: 6.9497, lng: 80.7891 },
  { day: 'DAY 11', name: 'Ella', lat: 6.8667, lng: 81.0466 },
  { day: 'DAY 12', name: 'Ella Adventure', lat: 6.8667, lng: 81.0466 },
  { day: 'DAY 13', name: 'Haputale & Balangoda', lat: 6.6615, lng: 80.6933 },
  { day: 'DAY 14', name: 'Negombo', lat: 7.2083, lng: 79.8358 },
];

const honeymoonRouteStops = [
  { day: 'DAY 01 & 02', name: 'Negombo', lat: 7.2083, lng: 79.8358 },
  { day: 'DAY 03 & 04', name: 'Bentota', lat: 6.4259, lng: 79.9958 },
  { day: 'DAY 05 to 07', name: 'Galle / Unawatuna', lat: 6.0535, lng: 80.221 },
  { day: 'DAY 08 & 09', name: 'Rainforest Escape', lat: 6.3667, lng: 80.4667 },
  { day: 'DAY 10', name: 'Return to Airport', lat: 7.18, lng: 79.884 },
];

const honeymoon2RouteStops = [
  { day: 'DAY 01', name: 'Negombo', lat: 7.2083, lng: 79.8358 },
  { day: 'DAY 02 & 03', name: 'Tangalle', lat: 6.024, lng: 80.7918 },
  { day: 'DAY 04', name: 'Udawalawe', lat: 6.4746, lng: 80.8883 },
  { day: 'DAY 05 & 06', name: 'Ella', lat: 6.8667, lng: 81.0466 },
  { day: 'DAY 07 & 08', name: 'Kandy', lat: 7.2906, lng: 80.6337 },
  { day: 'DAY 09', name: 'Negombo', lat: 7.2083, lng: 79.8358 },
  { day: 'DAY 10', name: 'Departure', lat: 7.18, lng: 79.884 },
];

const northCoastRouteStops = [
  { day: 'DAY 01', name: 'Negombo', lat: 7.2083, lng: 79.8358 },
  { day: 'DAY 02 & 03', name: 'Kalpitiya', lat: 8.2333, lng: 79.7167 },
  { day: 'DAY 04 & 05', name: 'Wilpattu', lat: 8.4867, lng: 80.0667 },
  { day: 'DAY 06 & 07', name: 'Mannar', lat: 8.9833, lng: 79.9167 },
  { day: 'DAY 08-10', name: 'Jaffna', lat: 9.6685, lng: 80.0074 },
  { day: 'RETURN', name: 'Negombo (Departure)', lat: 7.2083, lng: 79.8358 },
];

const eastCoastRouteStops = [
  { day: 'DAY 01', name: 'Negombo', lat: 7.2083, lng: 79.8358 },
  { day: 'DAY 02 & 03', name: 'Sigiriya', lat: 7.957, lng: 80.7603 },
  { day: 'DAY 04 & 05', name: 'Trincomalee', lat: 8.5874, lng: 81.2152 },
  { day: 'DAY 06 & 07', name: 'Pasikudah', lat: 7.91, lng: 81.5617 },
  { day: 'DAY 08 & 09', name: 'Arugam Bay', lat: 6.839, lng: 81.8368 },
  { day: 'DAY 10', name: 'Negombo (Departure)', lat: 7.2083, lng: 79.8358 },
];

// Route stops for Tour 1 (12 days / 11 nights) — Airport -> Negombo -> Anuradhapura -> Sigiriya -> Polonnaruwa -> Kandy -> Nuwara Eliya -> Ella -> Yala -> Mirissa -> Galle/Unawatuna -> Negombo -> Airport
const tour1RouteStops = [
  { day: 'DAY 01', name: 'Negombo (Arrival)', lat: 7.2083, lng: 79.8358 },
  { day: 'DAY 02', name: 'Anuradhapura', lat: 8.3114, lng: 80.4037 },
  { day: 'DAY 03', name: 'Sigiriya', lat: 7.957, lng: 80.7603 },
  { day: 'DAY 04', name: 'Polonnaruwa', lat: 7.9403, lng: 81.0188 },
  { day: 'DAY 05', name: 'Kandy', lat: 7.2906, lng: 80.6337 },
  { day: 'DAY 06', name: 'Nuwara Eliya', lat: 6.9497, lng: 80.7891 },
  { day: 'DAY 07', name: 'Ella', lat: 6.8667, lng: 81.0466 },
  { day: 'DAY 08', name: 'Yala', lat: 6.3723, lng: 81.5185 },
  { day: 'DAY 09', name: 'Mirissa', lat: 5.948, lng: 80.46 },
  { day: 'DAY 10', name: 'Galle / Unawatuna', lat: 6.0535, lng: 80.221 },
  { day: 'DAY 11', name: 'Negombo (Pre-departure)', lat: 7.2083, lng: 79.8358 },
  { day: 'DAY 12', name: 'Airport (Departure)', lat: 7.18, lng: 79.884 },
];

// Route stops for Tour 2 (6 days / 5 nights) — Airport -> Sigiriya -> Kandy -> Ella -> Mirissa -> Bentota -> Airport
const tour2RouteStops = [
  { day: 'DAY 01', name: 'Airport (Arrival)', lat: 7.18, lng: 79.884 },
  { day: 'DAY 01', name: 'Sigiriya', lat: 7.957, lng: 80.7603 },
  { day: 'DAY 02', name: 'Kandy', lat: 7.2906, lng: 80.6337 },
  { day: 'DAY 03', name: 'Ella', lat: 6.8667, lng: 81.0466 },
  { day: 'DAY 04', name: 'Mirissa', lat: 5.948, lng: 80.46 },
  { day: 'DAY 05', name: 'Bentota', lat: 6.425, lng: 80.003 },
  { day: 'DAY 06', name: 'Airport (Departure)', lat: 7.18, lng: 79.884 },
];

// Route stops for Tour 3 (8 days / 7 nights) — Airport -> Galle -> Mirissa -> Arugam Bay -> Pasikudah -> Nilaveli -> Kalpitiya -> Negombo -> Airport
const tour3RouteStops = [
  { day: 'DAY 01', name: 'Airport (Arrival)', lat: 7.18, lng: 79.884 },
  { day: 'DAY 01', name: 'Galle', lat: 6.0535, lng: 80.221 },
  { day: 'DAY 02', name: 'Mirissa', lat: 5.948, lng: 80.46 },
  { day: 'DAY 03', name: 'Arugam Bay', lat: 6.839, lng: 81.8368 },
  { day: 'DAY 04', name: 'Pasikudah', lat: 7.929, lng: 81.556 },
  { day: 'DAY 05', name: 'Nilaveli', lat: 8.7017, lng: 81.209 },
  { day: 'DAY 06', name: 'Kalpitiya', lat: 8.23, lng: 79.761 },
  { day: 'DAY 07', name: 'Negombo', lat: 7.2083, lng: 79.8358 },
  { day: 'DAY 08', name: 'Airport (Departure)', lat: 7.18, lng: 79.884 },
];

// Route stops for Tour 4 (8 days / 7 nights) — Airport -> Negombo -> Kandy -> Sigiriya -> Anuradhapura -> Ella -> Unawatuna -> Negombo -> Airport
const tour4RouteStops = [
  { day: 'DAY 01', name: 'Airport (Arrival)', lat: 7.18, lng: 79.884 },
  { day: 'DAY 01', name: 'Negombo', lat: 7.2083, lng: 79.8358 },
  { day: 'DAY 02', name: 'Kandy', lat: 7.2906, lng: 80.6337 },
  { day: 'DAY 03', name: 'Sigiriya', lat: 7.957, lng: 80.7603 },
  { day: 'DAY 04', name: 'Anuradhapura', lat: 8.3114, lng: 80.4037 },
  { day: 'DAY 05', name: 'Ella', lat: 6.8667, lng: 81.0466 },
  { day: 'DAY 06', name: 'Unawatuna', lat: 6.01, lng: 80.245 },
  { day: 'DAY 07', name: 'Negombo', lat: 7.2083, lng: 79.8358 },
  { day: 'DAY 08', name: 'Airport (Departure)', lat: 7.18, lng: 79.884 },
];

// Route stops for Tour 5 (7 days / 6 nights) — Airport -> Sigiriya -> Kandy -> Nuwara Eliya -> Ella -> Mirissa -> Galle -> Airport
const tour5RouteStops = [
  { day: 'DAY 01', name: 'Airport (Arrival)', lat: 7.18, lng: 79.884 },
  { day: 'DAY 01', name: 'Sigiriya', lat: 7.957, lng: 80.7603 },
  { day: 'DAY 02', name: 'Kandy', lat: 7.2906, lng: 80.6337 },
  { day: 'DAY 03', name: 'Nuwara Eliya', lat: 6.9497, lng: 80.7891 },
  { day: 'DAY 04', name: 'Ella', lat: 6.8667, lng: 81.0466 },
  { day: 'DAY 05', name: 'Mirissa', lat: 5.948, lng: 80.46 },
  { day: 'DAY 06', name: 'Galle', lat: 6.0535, lng: 80.221 },
  { day: 'DAY 07', name: 'Airport (Departure)', lat: 7.18, lng: 79.884 },
];

export const routes = {
  tour1RouteMap: { center: [7.0, 80.0], zoom: 7, routeStops: tour1RouteStops },
  tour2RouteMap: { center: [7.2, 80.4], zoom: 7, routeStops: tour2RouteStops },
  tour3RouteMap: { center: [7.2, 80.8], zoom: 7, routeStops: tour3RouteStops },
  tour4RouteMap: { center: [7.4, 80.5], zoom: 7, routeStops: tour4RouteStops },
  tour5RouteMap: { center: [7.1, 80.6], zoom: 7, routeStops: tour5RouteStops },
  tourRouteMap: { center: [7.4, 80.7], zoom: 7, routeStops: toursRouteStops },
  honeymoonRouteMap: { center: [6.9, 80.2], zoom: 8, routeStops: honeymoonRouteStops },
  honeymoon2RouteMap: { center: [6.7, 80.5], zoom: 8, routeStops: honeymoon2RouteStops },
  northCoastRouteMap: { center: [8.3, 80.0], zoom: 7, routeStops: northCoastRouteStops },
  eastCoastRouteMap: { center: [7.8, 81.2], zoom: 7, routeStops: eastCoastRouteStops },
  homeRouteMap: { center: [7.4, 80.7], zoom: 7, routeStops: toursRouteStops },
};
