import { useRouter } from 'expo-router';

import { HardEdgeScreen } from '../screens';

export default function HardEdgeRoute() {
  const router = useRouter();

  return <HardEdgeScreen onBack={() => router.dismissTo('/')} />;
}
