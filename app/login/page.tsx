
import { signIn } from "@/auth";

export default function LoginPage() {
return (
<main>
<h1>Մուտք գործել</h1>
<form
action={async (formData) => {
"use server";
await signIn("credentials", {
email: formData.get("email"),
password: formData.get("password"),
redirectTo: "/dashboard",
});
}}
>
<input
type="email"
name="email"
placeholder="Մուտքագրիր Email"
required
/>
<br />
<input
type="password"
name="password"
placeholder="Մուտքագրիր Password"
required
/>
<br />
<button type="submit">
Մուտք գործել
</button>
</form>
</main>
);
}