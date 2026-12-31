import { auth } from "@/auth"
import { ProfileForm } from "@/components/dashboard/profile/profile-form"
import { redirect } from "next/navigation"

/** Shows the signed-in user's profile details. */
export default async function ProfilePage() {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-semibold">Profile</h1>
      <ProfileForm user={session.user} />
    </div>
  )
}
