const Reanimated = {
  createAnimatedComponent: (Component) => Component,
  useSharedValue: (value) => ({ value }),
  useAnimatedStyle: (fn) => fn(),
  withSpring: (value) => value,
};

module.exports = Reanimated;
module.exports.default = Reanimated;
