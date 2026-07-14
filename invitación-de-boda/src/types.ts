/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Companion {
  name: string;
  dietary: string;
}

export interface RSVP {
  id: string;
  name: string;
  email: string;
  phone: string;
  confirmed: boolean;
  guestsCount: number;
  companions: Companion[];
  dietaryRestrictions: string;
  otherDietary?: string;
  customMessage: string;
  createdAt: string;
}

export interface EventDetail {
  id: string;
  title: string;
  time: string;
  location: string;
  address: string;
  mapUrl: string;
  icon: string;
}

export interface DressCodeColor {
  hex: string;
  name: string;
}

export interface GiftAccount {
  bankName: string;
  holderName: string;
  clabe: string;
  cardNumber?: string;
  currency: string;
}
