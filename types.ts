
export enum FormatType {
  FB_PROFILE = 'FB_PROFILE',
  FB_COVER = 'FB_COVER',
  APP_ICON = 'APP_ICON',
  IG_POST = 'IG_POST',
  TWITTER_BANNER = 'TWITTER_BANNER'
}

export interface FormatConfig {
  id: FormatType;
  label: string;
  description: string;
  aspectRatio: string;
  icon: string;
}

export interface TransformationResult {
  id: string;
  imageUrl: string;
  format: FormatType;
  timestamp: number;
  rationale?: string;
}
