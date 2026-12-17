import Link from 'next/link';

const categories = [
  ['Conventional', 'conventional'],
  ['Organic', 'organic'],
  ['Fish-based', 'fish-based'],
  ['Biostimulants', 'bio-stimulants'],
  ['Animal health', 'animal-health'],
];

export default function CategoriesPage() {
  return <main className="mx-auto max-w-4xl px-6 py-16">
    <h1 className="text-4xl font-bold">Product categories</h1>
    <ul className="mt-6 grid gap-3">
      {categories.map(([name, slug]) => <li key={slug}><Link className="underline" href={`/category/${slug}`}>{name}</Link></li>)}
    </ul>
  </main>;
}
