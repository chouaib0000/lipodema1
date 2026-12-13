'use client';

import { useEffect } from 'react';
import { trackContactClicks } from '../analytics';

/** Wires analytics click tracking once. (<html lang> comes from each language's root layout.) */
export default function ClientEffects() {
  useEffect(() => trackContactClicks(), []);
  return null;
}
