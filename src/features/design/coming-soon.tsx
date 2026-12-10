import { createContext, useContext, useState, type ReactNode } from 'react';
import { Keyboard, Modal, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Action, Copy } from './components';
import { spacing, useDesign } from './theme';

const ComingSoonContext = createContext<(() => void) | null>(null);

export function useComingSoon() {
  const show = useContext(ComingSoonContext);
  if (!show) throw new Error('useComingSoon requires a ComingSoonProvider');
  return show;
}

export function ComingSoonProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const { colors } = useDesign();
  const close = () => setVisible(false);

  function show() {
    Keyboard.dismiss();
    setVisible(true);
  }

  return <ComingSoonContext.Provider value={show}>
    {children}
    <Modal transparent animationType="fade" visible={visible} onRequestClose={close}>
      <SafeAreaView style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.center} bounces={false}>
          <View accessibilityViewIsModal onAccessibilityEscape={close}
            style={[styles.dialog, { backgroundColor: colors.raised, borderColor: colors.line }]}>
            <Copy variant="card" accessibilityRole="header">Bientôt dans Goododo</Copy>
            <Copy tone="muted">
              {"Cet écran n'est pas encore dans le prototype. On y travaille, entre deux siestes."}
            </Copy>
            <Action label="OK, compris" onPress={close} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  </ComingSoonContext.Provider>;
}

const styles = StyleSheet.create({
  overlay: { flex: 1 },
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
