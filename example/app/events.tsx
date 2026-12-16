import { useRouter, useLocalSearchParams } from 'expo-router';
import { EventsScreen } from '../screens';

export default function EventsRoute() {
  const router = useRouter();

  return <EventsScreen onBack={() => router.dismissTo('/')} />;
}
