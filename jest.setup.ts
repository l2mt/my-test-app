import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-reanimated');
jest.mock('react-native-reanimated/mock', () => {
  const Reanimated = {
    createAnimatedComponent: (Component: unknown) => Component,
    useSharedValue: (value: number) => ({ value }),
    useAnimatedStyle: (fn: () => Record<string, unknown>) => fn(),
    withSpring: (value: number) => value,
  };

  const module = {
    __esModule: true,
    default: Reanimated,
    ...Reanimated,
  } as typeof Reanimated & { default: typeof Reanimated };

  module.default.call = () => {};

  return module;
});

jest.mock('@expo/vector-icons/MaterialIcons', () => {
  const React = require('react');
  return function MockMaterialIcons(props: Record<string, unknown>) {
    return React.createElement('MaterialIcons', props, props.children);
  };
});
