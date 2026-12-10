import { router } from 'expo-router';
import { View } from 'react-native';

import { Art } from '@/features/design/art';
import { Action, Copy, Heading, Screen, layout } from '@/features/design/components';
import { useDesign } from '@/features/design/theme';
import { useAuth } from '@/lib/auth';

export default function KeepProfile() {
  const { colors } = useDesign();
  const { supported, user } = useAuth();
  return <Screen onBack={() => router.back()} footer={<>
    {supported && !user && <>
      <Action label="Créer un compte" onPress={() => router.push({ pathname: '/auth', params: { screen: 'signup', from: 'onboarding' } })} />
      <Action label="J’ai déjà un compte" variant="text" onPress={() => router.push({ pathname: '/auth', params: { from: 'onboarding' } })} />
    </>}
    <Action label={user ? 'Continuer' : 'Continuer sans compte'} variant={supported && !user ? 'text' : 'primary'}
      onPress={() => router.push('/onboarding/privacy')} />
  </>}>
    <Heading kicker="TON COMPTE" title={user ? 'Ton compte est prêt.' : 'Un compte pour Goododo ?'}
      description={user ? user.email : 'Tu peux utiliser Goododo avec un compte ou continuer en invité.'} />
    <View style={layout.row}>
      <Art name="lock" tintColor={colors.text} />
      <Copy variant="caption" tone="muted" style={layout.grow}>Tes notes et tes enregistrements restent sur cet appareil.</Copy>
    </View>
  </Screen>;
}
