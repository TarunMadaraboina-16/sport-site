"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth/client";

type SignOutButtonProps = {
  className?: string;
  onSuccess?: () => void;
}

export default function SignOutButton(props: SignOutButtonProps) {
  const [isPending, setIsPending] = useState(false);

  const handleSignOut = async () => {
    setIsPending(true);
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          setIsPending(false);
          if (props.onSuccess) {
            props.onSuccess();
          }
        },
      },
    });
  };

  return (
    <button
      disabled={isPending}
      onClick={handleSignOut}
      className={props.className || ""}
    >
      {isPending ? "Logging out..." : "Log Out"}
    </button>
  );
}
