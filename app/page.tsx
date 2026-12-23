import Link from "next/link";

export default function Home() {
return (
<main>
<h1>Dev & Do Academy</h1>
<h2>Սովորիր ծրագրավորում մեզ հետ</h2>

  <p>
    Սովորիր HTML, CSS, JavaScript, React և Next.js։
  </p>

  <Link href="/login">
    Մուտք գործել
  </Link>

  <br />

  <Link href="/dashboard">
    Անձնական էջ
  </Link>
</main>
);
}