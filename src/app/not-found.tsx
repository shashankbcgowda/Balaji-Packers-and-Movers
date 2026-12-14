import Link from "next/link";
import { ArrowLeft, Truck } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-card">
        <span className="not-found-mark"><Truck size={30} /></span>
        <p>404 · WRONG TURN</p>
        <h1>This page is<br /><em>off the route.</em></h1>
        <span>The page you’re looking for isn’t here. Let’s get you back on track.</span>
        <Link href="/" className="button button-gold"><ArrowLeft size={17} /> Back to home</Link>
      </div>
    </main>
  );
}
