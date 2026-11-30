import { ReactNode } from 'react';
import { View } from 'react-native';

const MainLayout = ({ children }: { children: ReactNode }) =>
  <View role="main" style={{ flex: 1 }}>
    {children}
  </View>;

export {
  MainLayout,
};
