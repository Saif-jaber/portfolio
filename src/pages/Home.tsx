import Hero from '../components/Hero';
import Work from '../components/Work';
import About from '../components/About';
import { useMeta } from '../lib/useMeta';

export default function Home() {
  useMeta({
    title: 'Saif Gaber | Full-Stack Web Developer',
    description: 'Full-stack developer in Ajman, UAE building production apps with React, Next.js, Node.js, TypeScript, PostgreSQL, and AI integrations.',
    path: '/'
  });

  return (
    <>
      <Hero />
      <Work />
      <About />
    </>
  );
}
