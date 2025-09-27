"use client";

import { useState } from "react";
import { signOut } from "@/lib/auth/client";
import { redirect } from "next/navigation";

type SignOutButtonProps = {
  className?: string;
}

export default function SignOutButton(props: SignOutButtonProps) {
  const [isPending, setIsPending] = useState(false);

  const onSignOut = async () => {
    setIsPending(true);
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          setIsPending(false);
          redirect("/");
        },
      },
    });
  };

  return (
    <button
      disabled={isPending}
      onClick={onSignOut}
      className={props.className || ""}
    >
      {isPending ? "Logging out..." : "Log Out"}
    </button>
  );
}
