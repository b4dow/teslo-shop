import { auth } from "@/auth.config";
import { Title } from "@/components";
import { redirect } from "next/navigation";

const Profile = async () => {
  const session = await auth();

  if (!session?.user) redirect("/");

  return (
    <div>
      <Title title="Perfil" />
      <pre>{JSON.stringify(session.user, null, 2)}</pre>

      <p className="text-3xl mb-10">{session.user.role}</p>
    </div>
  );
};
export default Profile;
