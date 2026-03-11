// Shared API type definitions for Kyber-Link
// These are the contracts between Route Handlers and client components.
// Sprint 2 will fill in the Route Handler implementations against these types.

/** A single live aircraft state from OpenSky Network */
export interface Aircraft {
  icao24: string;        // Unique ICAO 24-bit address
  callsign: string;      // Aircraft callsign (may be empty)
  originCountry: string;
  longitude: number;
  latitude: number;
  altitude: number;      // Barometric altitude in meters
  velocity: number;      // Velocity in m/s
  heading: number;       // True track in degrees (0-360)
  onGround: boolean;
  lastContact: number;   // Unix timestamp of last message
}

/** A satellite position from N2YO */
export interface Satellite {
  noradId: number;       // NORAD catalog number
  name: string;
  latitude: number;
  longitude: number;
  altitude: number;      // Altitude in km
  azimuth: number;       // Azimuth angle in degrees
  elevation: number;     // Elevation angle in degrees
  timestamp: number;     // Unix timestamp of position
}

/** A SpaceX launch record */
export interface Launch {
  id: string;
  name: string;
  dateUtc: string;       // ISO 8601
  dateUnix: number;      // Unix timestamp
  upcoming: boolean;
  success: boolean | null; // null if upcoming
  rocket: string;        // Rocket name
  launchpad: string;     // Launchpad name
  details: string | null;
  webcast: string | null; // YouTube URL
  article: string | null;
  wikipedia: string | null;
}

/** API error response shape */
export interface ApiError {
  error: string;
  message: string;
  retryAfter?: number;
}
