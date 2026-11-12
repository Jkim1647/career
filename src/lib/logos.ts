import type { ImageMetadata } from 'astro';
import hds from '../assets/logos/hds.png';
import sarang from '../assets/logos/sarang.png';
import ssafy from '../assets/logos/ssafy.png';

// 각 기관 공식 홈페이지 CI(hds-secu.com · sarang.org · ssafy.com). HDS는 하단 영문, 사랑의교회는 한글 워드마크를 잘라 심볼만 쓴다. 상표권은 각 기관에 있다.
export const logoNames = ['hds', 'sarang', 'ssafy'] as const;

export type LogoName = (typeof logoNames)[number];

export const logos: Record<LogoName, { image: ImageMetadata; alt: string }> = {
  hds: { image: hds, alt: '에이치디에스' },
  sarang: { image: sarang, alt: '사랑의교회' },
  ssafy: { image: ssafy, alt: '삼성청년SW·AI아카데미(SSAFY)' },
};
