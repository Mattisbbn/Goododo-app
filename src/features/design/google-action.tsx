import { Action, Copy } from './components';
import { useDesign } from './theme';

export function GoogleAction({ label = 'Continuer avec Google', onPress, disabled }: {
  label?: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const { colors } = useDesign();
  return <Action label={label} variant="secondary" onPress={onPress} disabled={disabled}
    style={{ minHeight: 52, backgroundColor: colors.surface }}
    leading={<Copy variant="heading" style={{ color: '#4285f5' }}>G</Copy>} />;
}
