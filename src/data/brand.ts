export type LinkKind =
  | 'github'
  | 'acl'
  | 'arxiv'
  | 'npm'
  | 'web'
  | 'essay'
  | 'mail'
  | 'rss'
  | 'llms'
  | 'x'
  | 'linkedin'
  | 'note'
  | 'chat';

export type BrandMarkMode = 'bleed' | 'framed' | 'mono' | 'paper';

export interface BrandMarkSpec {
  src: string;
  mode?: BrandMarkMode;
  width?: number;
  height?: number;
}
