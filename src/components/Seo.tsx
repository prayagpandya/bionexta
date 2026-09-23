import { useEffect } from 'react';

type SeoProps = {
  title: string;
  description: string;
  keywords?: string[];
};

const setMeta = (name: string, content: string) => {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

export function Seo({ title, description, keywords }: SeoProps) {
  useEffect(() => {
    document.title = title;
    setMeta('description', description);
    if (keywords && keywords.length > 0) {
      setMeta('keywords', keywords.join(', '));
    }
  }, [title, description, keywords]);

  return null;
}