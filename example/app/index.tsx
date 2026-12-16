import { useRouter } from 'expo-router';

import { HomeScreen } from '../screens';

export default function HomeRoute() {
  const router = useRouter();

  return <HomeScreen onSelect={(screen) => router.push(`/${screen}`)} />;
}
