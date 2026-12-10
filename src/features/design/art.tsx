import { Image } from 'expo-image';

const mascot = require('../../../assets/figma/goododo-mascot.png');

const assets = {
  'goododo-symbol': { source: require('../../../assets/figma/goododo-symbol.svg'), size: 158.5, height: 155.902 },
  'goododo-wordmark': { source: require('../../../assets/figma/goododo-wordmark.svg'), size: 234.576, height: 60.3392 },
  'profile': { source: mascot, size: 150 },
  'back': { source: require('../../../assets/figma/back.svg'), size: 24 },
  'back-light': { source: require('../../../assets/figma/back-light.svg'), size: 24 },
  'check': { source: require('../../../assets/figma/check.svg'), size: 16 },
  'check-line': { source: require('../../../assets/figma/check-line.svg'), size: 20 },
  'check-big': { source: require('../../../assets/figma/check-big.svg'), size: 44 },
  'lock': { source: require('../../../assets/figma/lock.svg'), size: 24 },
  'avatar': { source: mascot, size: 44 },
  'home': { source: require('../../../assets/figma/home.svg'), size: 22 },
  'journal': { source: require('../../../assets/figma/journal.svg'), size: 22 },
  'planning': { source: require('../../../assets/figma/planning.svg'), size: 22 },
  'person': { source: require('../../../assets/figma/person.svg'), size: 22 },
  'journal-active': { source: require('../../../assets/figma/journal-active.svg'), size: 22 },
  'person-active': { source: require('../../../assets/figma/person-active.svg'), size: 22 },
  'home-inactive': { source: require('../../../assets/figma/home-inactive.svg'), size: 22 },
  'close': { source: require('../../../assets/figma/close.svg'), size: 24 },
  'close-light': { source: require('../../../assets/figma/close-light.svg'), size: 24 },
  'mood-1': { source: require('../../../assets/figma/mood-1.svg'), size: 32 },
  'mood-2': { source: require('../../../assets/figma/mood-2.svg'), size: 32 },
  'mood-3': { source: require('../../../assets/figma/mood-3.svg'), size: 32 },
  'mood-4': { source: require('../../../assets/figma/mood-4.svg'), size: 32 },
  'mood-5': { source: require('../../../assets/figma/mood-5.svg'), size: 32 },
  'eye': { source: require('../../../assets/figma/eye.svg'), size: 24 },
  'micro': { source: require('../../../assets/figma/micro.svg'), size: 24 },
  'noise': { source: require('../../../assets/figma/noise.svg'), size: 24 },
  'speech': { source: require('../../../assets/figma/speech.svg'), size: 24 },
} as const;

export type ArtName = keyof typeof assets;

export function Art({ name, tintColor, label }: {
  name: ArtName;
  tintColor?: string;
  label?: string;
}) {
  const asset = assets[name];
  const { source, size } = asset;
  return <Image source={source} contentFit="contain" tintColor={tintColor}
    accessibilityLabel={label} accessible={Boolean(label)} importantForAccessibility={label ? 'yes' : 'no'}
    style={{ width: size, height: 'height' in asset ? asset.height : size }} />;
}
