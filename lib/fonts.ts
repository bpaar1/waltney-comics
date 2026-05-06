import {
  Pirata_One,
  UnifrakturMaguntia,
  Playfair_Display,
  Libre_Baskerville,
  IM_Fell_English_SC,
  IM_Fell_English,
  Old_Standard_TT,
  Pinyon_Script,
} from "next/font/google";

export const pirataOne = Pirata_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-masthead",
  display: "swap",
});

export const unifraktur = UnifrakturMaguntia({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-masthead-fallback",
  display: "swap",
});

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const baskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

export const fellSC = IM_Fell_English_SC({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-smallcaps",
  display: "swap",
});

export const fellItalic = IM_Fell_English({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-italic",
  display: "swap",
});

export const oldStandard = Old_Standard_TT({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-ornament",
  display: "swap",
});

export const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

export const fontVariables = [
  pirataOne.variable,
  unifraktur.variable,
  playfair.variable,
  baskerville.variable,
  fellSC.variable,
  fellItalic.variable,
  oldStandard.variable,
  pinyon.variable,
].join(" ");
