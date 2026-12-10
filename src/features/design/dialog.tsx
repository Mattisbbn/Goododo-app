import type { ReactNode } from 'react';
import { Modal, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Action, Copy } from './components';
import { spacing, useDesign } from './theme';

export function Dialog({ visible, title, description, onClose, children }: {
  visible: boolean;
  title: string;
  description: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const { colors } = useDesign();
  return <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
    <SafeAreaView style={styles.overlay}>
      <ScrollView contentContainerStyle={styles.center} bounces={false}>
        <View accessibilityViewIsModal onAccessibilityEscape={onClose}
          style={[styles.dialog, { backgroundColor: colors.raised, borderColor: colors.line }]}>
          <Copy variant="card" accessibilityRole="header">{title}</Copy>
          <Copy tone="muted">{description}</Copy>
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  </Modal>;
}

export function ConfirmDialog({ busy, error, label, onConfirm, ...props }: {
  visible: boolean;
  title: string;
  description: string;
  onClose: () => void;
  busy: boolean;
  error?: string | null;
  label: string;
  onConfirm: () => void;
}) {
  return <Dialog {...props} onClose={() => { if (!busy) props.onClose(); }}>
    {error && <Copy accessibilityRole="alert" tone="danger">{error}</Copy>}
    <Action label={label} disabled={busy} onPress={onConfirm} />
    <Action label="Annuler" variant="text" disabled={busy} onPress={props.onClose} />
  </Dialog>;
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: '#07083a88' },
  center: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  dialog: {
    width: '100%',
    maxWidth: 312,
    borderWidth: 1.5,
    borderRadius: 24,
    padding: spacing.xl,
    gap: spacing.md,
  },
});
