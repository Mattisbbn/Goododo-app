import { createContext, useContext, useState, type ReactNode } from 'react';
import { Keyboard } from 'react-native';

import { Action } from './components';
import { Dialog } from './dialog';

const ComingSoonContext = createContext<(() => void) | null>(null);

export function useComingSoon() {
  const show = useContext(ComingSoonContext);
  if (!show) throw new Error('useComingSoon requires a ComingSoonProvider');
  return show;
}

export function ComingSoonProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const close = () => setVisible(false);

  function show() {
    Keyboard.dismiss();
    setVisible(true);
  }

  return <ComingSoonContext.Provider value={show}>
    {children}
    <Dialog visible={visible} onClose={close} title="Bientôt dans Goododo"
      description="Cet écran n'est pas encore dans le prototype. On y travaille, entre deux siestes.">
      <Action label="OK, compris" onPress={close} />
    </Dialog>
  </ComingSoonContext.Provider>;
}
