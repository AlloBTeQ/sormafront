// src/lib/fisi/price.ts — pure. The one place FISI's price is written down.
//
// Owner's decisions, 31 December 2026: every kind pays R30, counted differently.
//   Taxis and e-hailing  per car per month. A car taken off the road costs nothing.
//   Household            per home per month, everyone who works there included.
//   Short jobs           only for a month in which they pay someone.
//   Freelancer           per month.
// Nothing charges this yet: there is no FISI checkout.

import { BUSINESS_TYPES, type EmployerType } from './config';

export const FISI_CAR_PRICE_ZAR = 30;

export const paysPerCar = (type: EmployerType): boolean => BUSINESS_TYPES[type].vehicles;

/** What a month costs for this many cars on the road. */
export const fisiMonthly = (onTheRoad: number): number => onTheRoad * FISI_CAR_PRICE_ZAR;

export const FISI_PRICE_ZAR = 30;

/** The price as a visitor reads it: what it costs, then what that covers. */
export const PRICE_LINES: Record<EmployerType, { price: string; covers: string }> = {
  fleet: { price: `R${FISI_CAR_PRICE_ZAR} per car per month`, covers: 'You count only the cars on the road.' },
  ehailing: { price: `R${FISI_CAR_PRICE_ZAR} per car per month`, covers: 'You count only the cars on the road.' },
  domestic: { price: `R${FISI_PRICE_ZAR} per month for your home`, covers: 'Everyone who works there is included.' },
  contractor: { price: `R${FISI_PRICE_ZAR} for a month you pay people`, covers: 'A month with no work costs nothing.' },
  freelancer: { price: `R${FISI_PRICE_ZAR} per month`, covers: 'All your clients are included.' },
};
