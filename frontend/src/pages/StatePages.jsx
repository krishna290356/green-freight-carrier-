import React from 'react';
import { StateTransportPage } from '../components/StateTransportPage';
import { stateRoutes, relatedRoutes } from '../data/stateRoutes';

// Mumbai Page
export const BangaloreToMumbaiPage = () => (
  <StateTransportPage {...stateRoutes.mumbai} relatedRoutes={relatedRoutes.filter(r => r.url !== '/bangalore-to-mumbai-transport')} />
);

// Chennai Page
export const BangaloreToChennaiPage = () => (
  <StateTransportPage {...stateRoutes.chennai} relatedRoutes={relatedRoutes.filter(r => r.url !== '/bangalore-to-chennai-transport')} />
);

// Hyderabad Page
export const BangaloreToHyderabadPage = () => (
  <StateTransportPage {...stateRoutes.hyderabad} relatedRoutes={relatedRoutes.filter(r => r.url !== '/bangalore-to-hyderabad-transport')} />
);

// Pune Page
export const BangaloreToPunePage = () => (
  <StateTransportPage {...stateRoutes.pune} relatedRoutes={relatedRoutes.filter(r => r.url !== '/bangalore-to-pune-transport')} />
);

// Kolkata Page
export const BangaloreToKolkataPage = () => (
  <StateTransportPage {...stateRoutes.kolkata} relatedRoutes={relatedRoutes.filter(r => r.url !== '/bangalore-to-kolkata-transport')} />
);

// Kerala Page
export const BangaloreToKeralaPage = () => (
  <StateTransportPage {...stateRoutes.kerala} relatedRoutes={relatedRoutes} />
);

// Rajasthan Page
export const BangaloreToRajasthanPage = () => (
  <StateTransportPage {...stateRoutes.rajasthan} relatedRoutes={relatedRoutes} />
);

// Gujarat Page
export const BangaloreToGujaratPage = () => (
  <StateTransportPage {...stateRoutes.gujarat} relatedRoutes={relatedRoutes} />
);

// Uttar Pradesh Page
export const BangaloreToUttarPradeshPage = () => (
  <StateTransportPage {...stateRoutes.uttarpradesh} relatedRoutes={relatedRoutes} />
);

// Madhya Pradesh Page
export const BangaloreToMadhyaPradeshPage = () => (
  <StateTransportPage {...stateRoutes.madhyapradesh} relatedRoutes={relatedRoutes} />
);

// Punjab Page
export const BangaloreToPunjabPage = () => (
  <StateTransportPage {...stateRoutes.punjab} relatedRoutes={relatedRoutes} />
);

// Haryana Page
export const BangaloreToHaryanaPage = () => (
  <StateTransportPage {...stateRoutes.haryana} relatedRoutes={relatedRoutes} />
);

// Goa Page
export const BangaloreToGoaPage = () => (
  <StateTransportPage {...stateRoutes.goa} relatedRoutes={relatedRoutes} />
);

// Odisha Page
export const BangaloreToOdishaPage = () => (
  <StateTransportPage {...stateRoutes.odisha} relatedRoutes={relatedRoutes} />
);

// Andhra Pradesh Page
export const BangaloreToAndhraPradeshPage = () => (
  <StateTransportPage {...stateRoutes.andhrapradesh} relatedRoutes={relatedRoutes} />
);

// Bihar Page
export const BangaloreToBiharPage = () => (
  <StateTransportPage {...stateRoutes.bihar} relatedRoutes={relatedRoutes} />
);

// Jharkhand Page
export const BangaloreToJharkhandPage = () => (
  <StateTransportPage {...stateRoutes.jharkhand} relatedRoutes={relatedRoutes} />
);

// Uttarakhand Page
export const BangaloreToUttarakhandPage = () => (
  <StateTransportPage {...stateRoutes.uttarakhand} relatedRoutes={relatedRoutes} />
);

// Chhattisgarh Page
export const BangaloreToChattisgarhPage = () => (
  <StateTransportPage {...stateRoutes.chhattisgarh} relatedRoutes={relatedRoutes} />
);
