import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
export default async function Dashboard() {
const session = await auth();
if (!session) {
redirect("/login");
}
return (
<main>
<h1>Բարի գալուստ Dev & Do Academy</h1>
<h2>
Բարև, {session.user?.name}։
</h2>
<p>
Email: {session.user?.email}
</p>
<h3>Իմ դասընթացները</h3>
<ul>
<li>HTML և CSS</li>
<li>JavaScript</li>
<li>React</li>
<li>Next.js</li>
</ul>
<form
action={async () => {
"use server";
await signOut({ redirectTo: "/login" });
}}
>
<button type="submit">
Դուրս գալ
</button>
</form>
</main>
);
}