import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

import { Action, Copy, Heading, Panel, Screen } from '@/features/design/components';
import { ConfirmDialog } from '@/features/design/dialog';
import { useDesign } from '@/features/design/theme';
import { GoododoTabs } from '@/features/journal/tabs';
import { useOnboarding } from '@/features/onboarding/onboarding-context';
import { questions } from '@/features/onboarding/onboarding-data';
import { getSleeperProfile } from '@/features/onboarding/sleeper-profile';
import { useAuth } from '@/lib/auth';

export default function ProfileRoute() {
  const { data, reset, busy } = useOnboarding();
  const { user, supported } = useAuth();
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState(false);
  const sleeper = getSleeperProfile(data);

  async function resetProfile() {
    setError(false);
    try {
      await reset();
      setConfirm(false);
    } catch {
      setError(true);
    }
  }

  return <><Screen tabs={<GoododoTabs current="Moi" />}>
    <Heading kicker="GOODODO" title="Moi" />
    <Panel>
      <Copy variant="card">Mon profil</Copy>
      <Copy variant="label">{sleeper.title}</Copy>
      <Copy tone="muted">{sleeper.description}</Copy>
      <Copy tone="muted">{[data.age, data.gender].filter(Boolean).join(' · ')}</Copy>
      {questions.map(question => {
        const answers = data.answers[question.id];
        if (!answers?.length) return null;
        return <Copy key={question.id} tone="muted">{answers.join(' · ')}</Copy>;
      })}
    </Panel>
    <Action label="Mes données" variant="secondary" onPress={() => router.push('/data-settings')} />
    {supported && <Action label={user ? 'Mon compte' : 'Connexion ou création de compte'}
      variant="secondary" onPress={() => router.push('/auth')} />}
    <Action label="Réinitialiser mon profil" variant="text" disabled={busy} onPress={() => {
      setError(false);
      setConfirm(true);
    }} />
  </Screen>
    <ProfileWave />
    <ConfirmDialog visible={confirm} title="Réinitialiser ton profil ?"
      description="Tes réponses et tes préférences seront effacées." label="Réinitialiser"
      busy={busy} error={error ? 'Impossible de réinitialiser ton profil.' : null}
      onClose={() => setConfirm(false)} onConfirm={() => void resetProfile()} />
  </>;
}

function ProfileWave() {
  const { colors } = useDesign();
  const { width, height } = useWindowDimensions();
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(1);
  const radius = Math.hypot(width, height);

  useFocusEffect(useCallback(() => {
    if (reducedMotion) return;
    progress.set(0);
    progress.set(withTiming(1, { duration: 480, easing: Easing.out(Easing.quad) }));
  }, [progress, reducedMotion]));

  const wave = useAnimatedStyle(() => {
    const reveal = progress.get();
    return { transform: [{ scale: reveal }], opacity: 0.4 * (1 - reveal * reveal) };
  });

  if (reducedMotion) return null;
  return <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.waveClip]}>
    <Animated.View style={[styles.wave, {
      backgroundColor: colors.violet,
      width: 2 * radius,
      height: 2 * radius,
      borderRadius: radius,
      top: 48 - radius,
      right: 42 - radius,
    }, wave]} />
  </View>;
}

const styles = StyleSheet.create({
  waveClip: { overflow: 'hidden' },
  wave: { position: 'absolute' },
});
