import { useRouter } from 'expo-router';

import { ImageListScreen } from '../screens';

export default function ImageListRoute() {
  const router = useRouter();

  return <ImageListScreen onBack={() => router.dismissTo('/')} />;
}
