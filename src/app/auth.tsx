import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Action, Copy, Heading, Screen } from '@/features/design/components';
import { GoogleAction } from '@/features/design/google-action';
import { radius, spacing, type, useDesign } from '@/features/design/theme';
import { useOnboarding } from '@/features/onboarding/onboarding-context';
import { useAuth } from '@/lib/auth';

function Field({ label, code = false, value, onChange, onSubmit, disabled }: {
  label: string;
  code?: boolean;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
}) {
  const { colors } = useDesign();
  const [focused, setFocused] = useState(false);

  return <View style={styles.field}>
    <Copy variant="caption">{label}</Copy>
    <TextInput accessibilityLabel={label} autoCapitalize="none" autoCorrect={false}
      autoComplete={code ? 'one-time-code' : 'email'} keyboardType={code ? 'number-pad' : 'email-address'}
      maxLength={code ? 8 : 255} returnKeyType="go" value={value}
      onChangeText={onChange} onSubmitEditing={onSubmit} editable={!disabled}
      onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
      style={[type.body, styles.input, {
        color: colors.text, backgroundColor: colors.surface, borderColor: focused ? colors.violet : colors.line,
      }]} />
  </View>;
}

export default function AuthRoute() {
  const { screen, from } = useLocalSearchParams<{ screen?: 'signup'; from?: 'onboarding' }>();
  const navigation = useNavigation();
  const { completed } = useOnboarding();
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [attempt, setAttempt] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const busy = auth.busy || auth.restoring;
  const normalizedEmail = email.trim();

  function editEmail() {
    setAttempt(null);
    setCode('');
    setError(null);
    setStatus(null);
  }

  function back() {
    if (auth.busy) return;
    if (attempt) {
      editEmail();
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(completed ? '/profile' : '/');
    }
  }

  function continueAfterLogin() {
    if (!navigation.isFocused()) return;
    if (completed) {
      router.dismissTo('/profile');
    } else {
      router.replace(from === 'onboarding' ? '/onboarding/privacy' : '/onboarding/profile');
    }
  }

  async function submit(action: () => Promise<void>) {
    if (busy) return;
    setError(null);
    setStatus(null);
    try {
      await action();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'La demande a échoué. Réessaie dans un instant.');
    }
  }

  function sendCode() {
    if (!normalizedEmail) return;
    void submit(async () => {
      const next = await auth.sendEmailCode(normalizedEmail);
      if (!next) return;
      if (attempt) setStatus('Un nouveau code a été envoyé.');
      setAttempt(next);
      setCode('');
    });
  }

  function verifyCode() {
    if (!attempt || !/^\d{8}$/.test(code)) return;
    void submit(async () => {
      if (!await auth.verifyEmailCode(attempt, code)) return;
      editEmail();
      continueAfterLogin();
    });
  }

  function google() {
    void submit(async () => {
      if (!await auth.google()) return;
      if (auth.user) setStatus('Ton compte Google est associé.');
      else continueAfterLogin();
    });
  }

  const feedback = <>
    {auth.restoring && <Copy variant="caption" accessibilityLiveRegion="polite">Restauration de ta session…</Copy>}
    {auth.busy && <Copy variant="caption" accessibilityLiveRegion="polite">Demande en cours…</Copy>}
    {auth.restoreError && <>
      <Copy tone="danger" accessibilityRole="alert">{auth.restoreError}</Copy>
      <Action label="Réessayer de restaurer la session" variant="text" disabled={busy} onPress={auth.retryRestore} />
    </>}
    {error && <Copy tone="danger" accessibilityRole="alert">{error}</Copy>}
    {status && <Copy accessibilityLiveRegion="polite">{status}</Copy>}
  </>;

  if (!auth.supported) return <Screen onBack={back}>
    <Heading title="Ton compte Goododo" description="Ouvre l’application sur Android ou iPhone pour te connecter." />
  </Screen>;

  if (auth.user) return <Screen onBack={back} scrollFooter footer={<>
    {!completed && <Action label="Continuer" disabled={busy} onPress={continueAfterLogin} />}
    <Action label="Me déconnecter" variant="text" disabled={busy}
      onPress={() => void submit(async () => { await auth.logout(); })} />
  </>}>
    <Heading title="Mon compte" description={auth.user.email} />
    <GoogleAction label="Associer mon compte Google" disabled={busy} onPress={google} />
    {feedback}
  </Screen>;

  if (attempt) return <Screen onBack={back} scrollFooter footer={<>
    <Action label="Valider le code" disabled={busy || code.length !== 8} onPress={verifyCode} />
    <Action label="Renvoyer le code" variant="text" disabled={busy} onPress={sendCode} />
    <Action label="Modifier mon adresse e-mail" variant="text" disabled={busy} onPress={editEmail} />
  </>}>
    <Heading title="Vérifie ton e-mail" description={`Saisis le code à 8 chiffres envoyé à ${normalizedEmail}. Il expire après 10 minutes.`} />
    <Field key="code" label="Code de vérification" code value={code}
      onChange={value => setCode(value.replace(/\D/g, ''))} onSubmit={verifyCode} disabled={busy} />
    {feedback}
  </Screen>;

  return <Screen onBack={back} scrollFooter footer={
    <Action label="M’envoyer un code" disabled={busy || !normalizedEmail} onPress={sendCode} />
  }>
    <Heading title={screen === 'signup' ? 'Créer mon compte' : 'Se connecter'}
      description="Un code par e-mail suffit pour créer ton compte ou te reconnecter." />
    <GoogleAction disabled={busy} onPress={google} />
    <Copy tone="muted" variant="caption" style={styles.center}>ou</Copy>
    <Field key="email" label="Ton adresse e-mail" value={email} onChange={setEmail} onSubmit={sendCode} disabled={busy} />
    {feedback}
  </Screen>;
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs },
  input: {
    borderWidth: 1.5, borderRadius: radius.md, minHeight: 52,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
  },
  center: { textAlign: 'center' },
});
