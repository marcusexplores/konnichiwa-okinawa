import type { StaticImageData } from 'next/image';

export interface ImageMedia {
  type: 'image';
  src: StaticImageData;
  alt?: string;
}

export interface VideoMedia {
  type: 'video';
  src: string;
  poster?: StaticImageData;
  alt?: string;
  videoType?: string;
}

export type MediaItem = StaticImageData | ImageMedia | VideoMedia;
