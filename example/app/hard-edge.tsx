import { Stack, useRouter } from 'expo-router';

import { HardEdgeScreen } from '../screens';

export default function HardEdgeRoute() {
  const router = useRouter();

  return (
    <>
      {/* iOS 26+ draws its own soft edge under the status bar, which would stack with ours. */}
      <Stack.Screen options={{ scrollEdgeEffects: { top: 'hidden' } }} />
      <HardEdgeScreen onBack={() => router.dismissTo('/')} />
    </>
  );
}
