import { Profile } from "@/assets/images/background";
import * as Gallery from "@/assets/images/gallery";
import Profile1600 from "@/assets/images/responsive/background/profile-1600.webp";
import Family1280 from "@/assets/images/responsive/gallery/image-family-1280.webp";
import Football1280 from "@/assets/images/responsive/gallery/image-football-1280.webp";
import Gaming1280 from "@/assets/images/responsive/gallery/image-gaming-1280.webp";
import Gym1280 from "@/assets/images/responsive/gallery/image-gym-1280.webp";
import PlayingGuitar1280 from "@/assets/images/responsive/gallery/image-playing-guitar-1280.webp";
import Reading1280 from "@/assets/images/responsive/gallery/image-reading-1280.webp";

interface ImageMetadata {
  width: number;
  height: number;
  srcSet?: string;
}

// Variantes responsivas produzidas a partir dos originais preservados no repositório.
export const imageMetadata: Record<string, ImageMetadata> = {
  // Retrato
  [Profile]: {
    width: 960,
    height: 1440,
    srcSet: `${Profile} 960w, ${Profile1600} 1600w`,
  },
  // Galeria pessoal
  [Gallery.Family]: {
    width: 640,
    height: 853,
    srcSet: `${Gallery.Family} 640w, ${Family1280} 1280w`,
  },
  [Gallery.Football]: {
    width: 640,
    height: 480,
    srcSet: `${Gallery.Football} 640w, ${Football1280} 1280w`,
  },
  [Gallery.Gaming]: {
    width: 640,
    height: 853,
    srcSet: `${Gallery.Gaming} 640w, ${Gaming1280} 1280w`,
  },
  [Gallery.Gym]: {
    width: 640,
    height: 1077,
    srcSet: `${Gallery.Gym} 640w, ${Gym1280} 1280w`,
  },
  [Gallery.PlayingGuitar]: {
    width: 640,
    height: 1044,
    srcSet: `${Gallery.PlayingGuitar} 640w, ${PlayingGuitar1280} 1280w`,
  },
  [Gallery.Reading]: {
    width: 640,
    height: 853,
    srcSet: `${Gallery.Reading} 640w, ${Reading1280} 1280w`,
  },
};
