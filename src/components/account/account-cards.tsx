import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { VerifyEmailButton } from "@/components/auth/verify-email-button";
import { DeleteAccountDialog } from "@/components/account/delete-account-dialog";

type User = {
  name: string;
  email: string;
  role: string;
  emailVerified: boolean;
  createdAt: Date | null;
};

type ProfileCardProps = {
  user: User;
};

export const ProfileCard = (props: ProfileCardProps) => {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Profile Information</CardTitle>
        <CardDescription>Your personal details</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-muted-foreground">Name</span>
          <span>{props.user.name}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-muted-foreground">Email</span>
          <span>{props.user.email}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export const AccountDetailsCard = (props: ProfileCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Account Details</CardTitle>
        <CardDescription>Account status and role</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-muted-foreground">Role</span>
          <span className="capitalize">{props.user.role}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-muted-foreground">Email Verified</span>
          <div className="flex items-center">
            <span>{props.user.emailVerified ? "Yes" : "No"}</span>
            {!props.user.emailVerified && <VerifyEmailButton />}
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-muted-foreground">Member Since</span>
          <span>
            {props.user.createdAt ? new Date(props.user.createdAt).toLocaleDateString() : 'Unknown'}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export const DangerZoneCard = () => {
  return (
    <Card className="flex flex-col border-destructive/20">
      <CardHeader>
        <CardTitle className="text-destructive">Danger Zone</CardTitle>
        <CardDescription>Permanently delete your account and its data.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-end">
        <DeleteAccountDialog />
      </CardContent>
    </Card>
  );
};

type ManagementCardData = {
  title: string;
  description: string;
  href: string;
  count: number;
  comingSoon?: boolean;
};

type ManagementCardProps = {
  card: ManagementCardData;
};

export const ManagementCard = (props: ManagementCardProps) => {
  return (
    <Card className={`flex flex-col ${props.card.comingSoon ? "opacity-60" : ""}`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {props.card.title}
          <span className="text-xl font-bold text-primary">{props.card.count}</span>
        </CardTitle>
        <CardDescription>{props.card.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-end">
        {props.card.comingSoon ? (
          <Button variant="secondary" disabled>
            Coming Soon
          </Button>
        ) : (
          <Link href={props.card.href}>
            <Button>Manage {props.card.title}</Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
};
