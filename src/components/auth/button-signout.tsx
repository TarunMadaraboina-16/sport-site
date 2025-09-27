"use client";

import { signOut } from "@/lib/auth/client";
import { useState } from "react";

type SignOutButtonProps = {
  className?: string;
  onSuccess?: () => void;
  children?: React.ReactNode;
};

export default function SignOutButton(props: SignOutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSignOut = async () => {
    setIsLoading(true);
    try {
      await signOut();
      props.onSuccess?.();
    } catch (error) {
      console.error("Sign out error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      className={props.className}
      onClick={handleSignOut}
      disabled={isLoading}
    >
      {props.children || (isLoading ? "Signing out..." : "Sign Out")}
    </button>
  );
}