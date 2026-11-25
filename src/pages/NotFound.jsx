import Link from "../components/AppLink";

export default function NotFound() {
  return (
    <main className="hx shop"><div className="hx-wrap nf"><h1>That page is not on United States Foundries.</h1><p>The product or category may have moved.</p><Link className="hx-btn" to="/category/all">Shop all USF products</Link></div></main>
  );
}
