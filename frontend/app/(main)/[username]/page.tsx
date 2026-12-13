import { Suspense } from "react";
import { ProfilePage } from "@/components/5_pages";

interface UserProfilePageProps {
  params: Promise<{ username: string }>;
}

async function UserProfileContent({ params }: UserProfilePageProps) {
  const { username } = await params;
  return <ProfilePage username={username} />;
}

export default function UserProfilePage({ params }: UserProfilePageProps) {
  return (
    <Suspense
      fallback={
        <p className="py-8 text-center text-sm text-on-surface-muted" role="status">
          Memuat profil...
        </p>
      }
    >
      <UserProfileContent params={params} />
    </Suspense>
  );
}