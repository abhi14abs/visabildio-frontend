import { homeFaqs } from "@/lib/home-content";
import "../home.css";
export default function HomeFAQ() {
  return <section className="studio-wrap studio-section studio-faq" id="home-faq" aria-labelledby="home-faq-title"><div><p className="studio-eyebrow">HÄUFIGE FRAGEN</p><h2 id="home-faq-title">Fragen zum Passbild,<br />klar beantwortet.</h2><p className="studio-muted">Alles Wichtige vorab<br />auf einen Blick.</p></div><div>{homeFaqs.map(({ q, a }) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>;
}
