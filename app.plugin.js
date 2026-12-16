const { withAppBuildGradle, withGradleProperties } = require('expo/config-plugins');

const PROPERTY = 'expoBackdrop.composeBlur';
const MARKER =
  '// expo-backdrop: Compose 1.13 needs SDK 37.1, and compileSdkVersion only holds the major version';

/** Opts the app in to `ComposeProgressiveBlurView`, which is built on Jetpack Compose 1.13. */
module.exports = function withExpoBackdrop(config) {
  config = withGradleProperties(config, (config) => {
    config.modResults = config.modResults.filter(
      (item) => !(item.type === 'property' && item.key === PROPERTY)
    );
    config.modResults.push({ type: 'property', key: PROPERTY, value: 'true' });
    return config;
  });

  return withAppBuildGradle(config, (config) => {
    const { contents, language } = config.modResults;
    if (contents.includes(MARKER)) return config;
    if (language !== 'groovy') {
      throw new Error('expo-backdrop: the config plugin only supports a Groovy app/build.gradle.');
    }
    config.modResults.contents = `${contents.trimEnd()}

${MARKER}
if (rootProject.ext.compileSdkVersion == 37) {
    android.compileSdkMinor = 1
}
`;
    return config;
  });
};
