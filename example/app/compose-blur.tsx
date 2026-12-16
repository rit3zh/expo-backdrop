import { useRouter } from 'expo-router';

import { ComposeBlurScreen } from '../screens';

export default function ComposeBlurRoute() {
  const router = useRouter();

  return <ComposeBlurScreen onBack={() => router.dismissTo('/')} />;
}
