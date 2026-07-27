//! src/lib/currencyFlag.js

import { FLAG_MAP } from "../constants/flag";

export default function displayFlag(currencyCode){
    const countryCode = FLAG_MAP[currencyCode];
    return countryCode ? `/flags/${countryCode}.webp` : null;
}