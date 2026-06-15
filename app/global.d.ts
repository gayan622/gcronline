import { GoogleMapsLibrary } from '@googlemaps/js-api-loader';

declare global {
  interface Window {
    google: any;
  }
}