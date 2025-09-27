"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { sendVerificationEmail } from "@/actions/email";
import { toastManager } from "@/hooks/use-toast";

type VerifyEmailButtonProps = {
  onSuccess?: () => void;
  onError?: (error: string) => void;
};

export const VerifyEmailButton = (props: VerifyEmailButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleVerifyEmail = async () => {
    setIsLoading(true);
    try {
      const result = await sendVerificationEmail();

      if (result.error) {
        const errorMessage = result.error;
        toastManager.add({
          type: "error",
          title: errorMessage
        });
        props.onError?.(errorMessage);
      } else {
        const successMessage = "Verification email sent! Check your inbox.";
        toastManager.add({
          type: "success",
          title: successMessage
        });
        props.onSuccess?.();
      }
    } catch (error) {
      console.error("Verification email error:", error);
      const errorMessage = "An unexpected error occurred";
      toastManager.add({
        type: "error",
        title: errorMessage
      });
      props.onError?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleVerifyEmail}
      disabled={isLoading}
      className="ml-2 h-6 px-2 text-xs"
    >
      {isLoading ? "Sending..." : "Verify"}
    </Button>
  );
};