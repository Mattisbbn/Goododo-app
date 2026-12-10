import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { Art } from '@/features/design/art';
import { Action, Copy, Screen, layout } from '@/features/design/components';
import { spacing, useDesign } from '@/features/design/theme';

export default function Welcome() {
  const { colors, light } = useDesign();
  return <Screen contentStyle={[layout.center, styles.content]} footer={<>
    <Action label="C’est parti" onPress={() => router.push('/onboarding/profile')} />
    <Action label="J’ai déjà un compte" variant="text" onPress={() => router.push('/auth')} />
  </>}>
    <Art name="goododo-symbol" />
    <Art name="goododo-wordmark" label="Goododo" tintColor={light ? colors.text : undefined} />
    <Copy variant="title" style={[styles.center, styles.heading]} accessibilityRole="header">
      Bienvenue ! On fait connaissance ?
    </Copy>
    <Copy variant="intro" tone="muted" style={styles.center}>
      6 questions, 1 minute. Pour que Goododo s’adapte à ta vie, pas l’inverse.
    </Copy>
  </Screen>;
}

const styles = StyleSheet.create({
  content: { paddingTop: 40, gap: spacing.screen },
  heading: { paddingTop: spacing.xl },
  center: { textAlign: 'center' },
});
