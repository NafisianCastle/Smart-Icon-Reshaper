
import { FormatType, FormatConfig } from './types';

export const FORMATS: FormatConfig[] = [
  {
    id: FormatType.FB_PROFILE,
    label: 'FB Profile',
    description: '1:1 Square, optimized for circular cropping.',
    aspectRatio: '1:1',
    icon: '👤'
  },
  {
    id: FormatType.FB_COVER,
    label: 'FB Cover',
    description: '16:9 Wide, extended background and landscape layout.',
    aspectRatio: '16:9',
    icon: '🖼️'
  },
  {
    id: FormatType.APP_ICON,
    label: 'App Icon',
    description: 'Sleek mobile style with subtle shadows and depth.',
    aspectRatio: '1:1',
    icon: '📱'
  },
  {
    id: FormatType.IG_POST,
    label: 'IG Post',
    description: 'High quality square format for social engagement.',
    aspectRatio: '1:1',
    icon: '📸'
  },
  {
    id: FormatType.TWITTER_BANNER,
    label: 'Twitter Banner',
    description: '3:1 Ultra-wide cinematic crop for profile headers.',
    aspectRatio: '3:1',
    icon: '🐦'
  }
];
