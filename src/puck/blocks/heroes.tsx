import Image from 'next/image';
import {
  HeroIllustration,
  SlideIllustration,
} from '@/components/illustrations';
import { Carousel } from '@/components/site/carousel';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { ButtonRow, MoreLink } from '@/components/ui/button-link';
import { CheckMark } from '@/components/ui/icon-badge';
import type { BlockProps } from '../types';

const Ticks = ({ items }: { items: { text: string }[] }) =>
  items.length > 0 && (
    <ul className="ticks">
      {items.map((item, i) => (
        <li key={i}>
          <CheckMark />
          {item.text}
        </li>
      ))}
    </ul>
  );

export function Hero(props: BlockProps['Hero']) {
  const { image } = props;
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <Breadcrumbs crumbs={props.crumbs} />
          {props.eyebrow && <span className="eyebrow">{props.eyebrow}</span>}
          <h1>{props.heading}</h1>
          <p className="lead">{props.lead}</p>
          <ButtonRow buttons={props.buttons} />
          <Ticks items={props.ticks} />
        </div>
        {image?.src ? (
          <Image
            className="hero-img"
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 1023px) 100vw, 580px"
            preload
          />
        ) : (
          <div className="mock-scroll">
            <HeroIllustration name={props.art} />
          </div>
        )}
      </div>
    </section>
  );
}

export function HeroCarousel({
  puck,
  ...props
}: BlockProps['HeroCarousel'] & { puck?: { isEditing: boolean } }) {
  const slides = props.slides.map((slide) => ({
    label: slide.tag,
    className: `s-${slide.theme}`,
    content: (
      <>
        <div className="art">
          <SlideIllustration name={slide.art} />
        </div>
        <div className="cap">
          <span className="tag">{slide.tag}</span>
          <b>{slide.title}</b>
          <span>{slide.text}</span>
          <MoreLink href={slide.href} label="Explore" about={slide.tag} />
        </div>
      </>
    ),
  }));
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          {props.eyebrow && <span className="eyebrow">{props.eyebrow}</span>}
          <h1>{props.heading}</h1>
          <p className="lead">{props.lead}</p>
          <ButtonRow buttons={props.buttons} />
          <Ticks items={props.ticks} />
        </div>
        <div>
          <Carousel slides={slides} autoplay={!puck?.isEditing} />
        </div>
      </div>
    </section>
  );
}

export function PageHero(props: BlockProps['PageHero']) {
  return (
    <section className="chero">
      <div className="wrap-c">
        <Breadcrumbs crumbs={props.crumbs} />
        {props.eyebrow && <span className="eyebrow">{props.eyebrow}</span>}
        <h1>{props.heading}</h1>
        <p className="lead">{props.lead}</p>
        <ButtonRow buttons={props.buttons} />
      </div>
    </section>
  );
}
