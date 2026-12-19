import { Aftercare } from '@/components/Aftercare';
import { CaseStudies } from '@/components/CaseStudies';
import { Craft } from '@/components/Craft';
import { Creations } from '@/components/Creations';
import { Enquire } from '@/components/Enquire';
import { Faq } from '@/components/Faq';
import { HeroImmersive } from '@/components/HeroImmersive';
import { LongStory } from '@/components/LongStory';
import { Process } from '@/components/Process';
import { ScrollEffects } from '@/components/ScrollEffects';
import { Story } from '@/components/Story';
import { TrustBar } from '@/components/TrustBar';

const Home = () => (
  <main id="top">
    <ScrollEffects />
    <HeroImmersive />
    <TrustBar />
    <Story />
    <LongStory />
    <Craft />
    <Creations />
    <CaseStudies />
    <Process />
    <Faq />
    <Aftercare />
    <Enquire />
  </main>
);

export default Home;
