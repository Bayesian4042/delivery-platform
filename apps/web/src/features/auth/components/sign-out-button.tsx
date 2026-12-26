'use client';

import { useRouter } from 'next/navigation';
import { authClient } from '@/shared/auth/auth-client';

export function SignOutButton() {
  const router = useRouter();

  function signOut() {
    void authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push('/login');
          router.refresh();
        },
      },
    });
  }

  return (
    <button
      className="text-muted hover:text-ink justify-self-start text-sm underline-offset-4 hover:underline"
      onClick={signOut}
      type="button"
    >
      Sign out
    </button>
  );
}
