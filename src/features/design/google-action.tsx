import { useComingSoon } from './coming-soon';
import { Action, Copy } from './components';
import { useDesign } from './theme';

export function GoogleAction() {
  const { colors } = useDesign();
  const showComingSoon = useComingSoon();
  return <Action label="Continuer avec Google" variant="secondary" onPress={showComingSoon}
    style={{ minHeight: 52, backgroundColor: colors.surface }}
    leading={<Copy variant="heading" style={{ color: '#4285f5' }}>G</Copy>} />;
}
