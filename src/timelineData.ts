export type DesignType = "home-button" | "notch" | "dynamic-island";

export interface IPhoneItem {
  year: number;
  model: string;
  feature: string;
  designType: DesignType;
  screenSize: string;
  chip: string;
  tagline?: string;
}

/**
 * Flagship iPhone timeline data from 2007 to the current lineup.
 * Fully editable: modify titles, features, or add new generations.
 */
export const IPHONE_TIMELINE_DATA: IPhoneItem[] = [
  {
    year: 2007,
    model: "iPhone",
    feature: "Multi-Touch & Mobile Safari",
    designType: "home-button",
    screenSize: '3.5" Multi-Touch',
    chip: "Samsung 412 MHz",
    tagline: "Apple reinvents the phone.",
  },
  {
    year: 2008,
    model: "iPhone 3G",
    feature: "App Store & 3G Cellular",
    designType: "home-button",
    screenSize: '3.5" Display',
    chip: "412 MHz ARM",
    tagline: "The iPhone you have been waiting for.",
  },
  {
    year: 2009,
    model: "iPhone 3GS",
    feature: "Video Recording & 2x Performance",
    designType: "home-button",
    screenSize: '3.5" Display',
    chip: "Samsung 600 MHz",
    tagline: "The fastest, most powerful iPhone yet.",
  },
  {
    year: 2010,
    model: "iPhone 4",
    feature: "Retina Display & Glass-Steel Frame",
    designType: "home-button",
    screenSize: '3.5" Retina (326 ppi)',
    chip: "Apple A4",
    tagline: "This changes everything. Again.",
  },
  {
    year: 2011,
    model: "iPhone 4S",
    feature: "Siri Assistant & Dual-Core A5",
    designType: "home-button",
    screenSize: '3.5" Retina',
    chip: "Apple A5",
    tagline: "It's the most amazing iPhone yet.",
  },
  {
    year: 2012,
    model: "iPhone 5",
    feature: 'Taller 4" Screen & Lightning Connector',
    designType: "home-button",
    screenSize: '4.0" 16:9 Retina',
    chip: "Apple A6",
    tagline: "The biggest thing to happen to iPhone since iPhone.",
  },
  {
    year: 2013,
    model: "iPhone 5s",
    feature: "Touch ID & 64-Bit A7 Architecture",
    designType: "home-button",
    screenSize: '4.0" Retina',
    chip: "Apple A7 (64-bit)",
    tagline: "Forward thinking.",
  },
  {
    year: 2014,
    model: "iPhone 6",
    feature: '4.7" Retina HD & Apple Pay (NFC)',
    designType: "home-button",
    screenSize: '4.7" Retina HD',
    chip: "Apple A8",
    tagline: "Bigger than bigger.",
  },
  {
    year: 2015,
    model: "iPhone 6s",
    feature: "3D Touch & 4K Video Recording",
    designType: "home-button",
    screenSize: '4.7" 3D Touch',
    chip: "Apple A9",
    tagline: "The only thing that's changed is everything.",
  },
  {
    year: 2016,
    model: "iPhone 7",
    feature: "Dual Speakers & IP67 Water Resistance",
    designType: "home-button",
    screenSize: '4.7" Wide Color',
    chip: "Apple A10 Fusion",
    tagline: "This is 7.",
  },
  {
    year: 2017,
    model: "iPhone X",
    feature: "Edge-to-Edge Super Retina OLED & Face ID",
    designType: "notch",
    screenSize: '5.8" Super Retina',
    chip: "Apple A11 Bionic",
    tagline: "Say hello to the future.",
  },
  {
    year: 2018,
    model: "iPhone XS",
    feature: "Smart HDR & 7nm A12 Neural Engine",
    designType: "notch",
    screenSize: '5.8" Super Retina OLED',
    chip: "Apple A12 Bionic",
    tagline: "Welcome to the big screens.",
  },
  {
    year: 2019,
    model: "iPhone 11 Pro",
    feature: "Triple-Camera System & Night Mode",
    designType: "notch",
    screenSize: '5.8" Super Retina XDR',
    chip: "Apple A13 Bionic",
    tagline: "And then there was Pro.",
  },
  {
    year: 2020,
    model: "iPhone 12 Pro",
    feature: "5G Speed, Ceramic Shield & MagSafe",
    designType: "notch",
    screenSize: '6.1" Super Retina XDR',
    chip: "Apple A14 Bionic",
    tagline: "It's a leap year.",
  },
  {
    year: 2021,
    model: "iPhone 13 Pro",
    feature: "ProMotion 120Hz & Cinematic Video",
    designType: "notch",
    screenSize: '6.1" ProMotion 120Hz',
    chip: "Apple A15 Bionic",
    tagline: "Oh. So. Pro.",
  },
  {
    year: 2022,
    model: "iPhone 14 Pro",
    feature: "Dynamic Island & 48MP Main Camera",
    designType: "dynamic-island",
    screenSize: '6.1" Always-On OLED',
    chip: "Apple A16 Bionic",
    tagline: "Pro. Beyond.",
  },
  {
    year: 2023,
    model: "iPhone 15 Pro",
    feature: "Aerospace Titanium & USB-C Port",
    designType: "dynamic-island",
    screenSize: '6.1" Titanium Frame',
    chip: "Apple A17 Pro (3nm)",
    tagline: "Titanium. So strong. So light. So Pro.",
  },
  {
    year: 2024,
    model: "iPhone 16 Pro",
    feature: "Camera Control & Apple Intelligence",
    designType: "dynamic-island",
    screenSize: '6.3" Borderless OLED',
    chip: "Apple A18 Pro",
    tagline: "Built for Apple Intelligence.",
  },
];
