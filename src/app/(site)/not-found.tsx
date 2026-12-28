import { ButtonLink } from '@/components/ui/button-link';

export default function NotFound() {
  return (
    <section className="chero status-page">
      <div className="wrap-c">
        <span className="eyebrow">404</span>
        <h1>We can’t find that page</h1>
        <p className="lead">It may have moved. These links will help.</p>
        <div className="btns">
          <ButtonLink href="/" label="Go to the home page" />
          <ButtonLink href="/contact" label="Contact us" variant="outline" />
        </div>
      </div>
    </section>
  );
}
