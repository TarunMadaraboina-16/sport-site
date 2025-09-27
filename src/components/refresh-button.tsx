"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { toastManager } from "@/hooks/use-toast";

type RefreshButtonProps = {
  onRefresh: () => Promise<{ error: boolean; remaining?: number; timestamp?: number }>;
};

export const RefreshButton = (props: RefreshButtonProps) => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    if (isRefreshing) return;

    setIsRefreshing(true);

    try {
      const result = await props.onRefresh();

      if (result.error && result.remaining) {
        // Still on cooldown
        const minutes = Math.floor(result.remaining / 1000 / 60);
        const seconds = Math.floor((result.remaining / 1000) % 60);
        const timeStr = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;

        toastManager.add({
          type: "error",
          title: "Please wait before refreshing",
          description: `You can refresh again in ${timeStr}`
        });
      } else if (!result.error) {
        toastManager.add({
          type: "success",
          title: "Data refreshed",
          description: "Soccer directory data has been updated"
        });
      }
    } catch (error) {
      toastManager.add({
        type: "error",
        title: "Refresh failed",
        description: "Unable to refresh data. Please try again."
      });
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleRefresh}
      disabled={isRefreshing}
      className="flex items-center gap-2"
    >
      <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
      {isRefreshing ? 'Refreshing...' : 'Refresh'}
    </Button>
  );
};