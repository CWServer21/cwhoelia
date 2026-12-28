import Image from 'next/image';
import { Section, SectionHeading } from '@/components/ui/section';
import { jsonLd } from '@/lib/site';
import type { BlockProps } from '../types';

export function Faq(props: BlockProps['Faq']) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: props.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      <div className="faq">
        {props.items.map((item, i) => (
          <details key={i} open={props.firstOpen && i === 0}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
      {props.structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
      )}
    </Section>
  );
}

export function RichText(props: BlockProps['RichText']) {
  return (
    <Section {...props}>
      <div className="legal">{props.content}</div>
    </Section>
  );
}

export function ImageBlock(props: BlockProps['ImageBlock']) {
  const { image, caption } = props;
  return (
    <Section {...props}>
      {image?.src ? (
        <figure className="figure">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 1116px) 100vw, 1052px"
          />
          {caption && <figcaption className="note">{caption}</figcaption>}
        </figure>
      ) : (
        <p className="note">Choose an image in the panel on the right.</p>
      )}
    </Section>
  );
}
