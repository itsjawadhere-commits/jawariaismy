import MainContent from './components/MainContent';
import Chapter from './components/Chapter';
import SiteFooter from './components/SiteFooter';
import Hero from './components/Hero';
import ChristmasSong from './components/ChristmasSong';
import AnniversaryLetter from './components/AnniversaryLetter';
import DaysSince from './components/DaysSince';
import Timeline from './components/Timeline';
import MoonSection from './components/MoonSection';
import MoodCheck from './components/MoodCheck';
import OddsSection from './components/OddsSection';
import ScatteredNotes from './components/ScatteredNotes';
import ScratchCard from './components/ScratchCard';
import ReasonsGenerator from './components/ReasonsGenerator';
import PromiseJar from './components/PromiseJar';
import HoldToReveal from './components/HoldToReveal';
import Constellation from './components/Constellation';
import AudioPlayer from './components/AudioPlayer';
import ThingsToDoTimeline from './components/ThingsToDoTimeline';
import DaysMet from './components/DaysMet';
import BirthdaySection from './components/BirthdaySection';

export default function Home() {
  return (
    <MainContent>
      {/* HERO — stands alone, before the chapters begin */}
      <Hero />

      {/* Last Christmas, December only */}
      <ChristmasSong />

      {/* ANNIVERSARY LETTER — right under the hero, from Oct 6 (PKT) onward */}
      <AnniversaryLetter />

      {/* ============ CHAPTER I — THE BEGINNING ============ */}
      <Chapter
        title="The Beginning"
        epigraph="How everything started, and the shape of the sky the night it did."
        className="beginning"
      >

      <MoonSection />

      <DaysSince />

      <Timeline
        className="phases"
        heading="The Phases"
        entries={[
          {
            label: 'the prelude',
            moon: 6,
            text: 'The number of layers I had to unfold to know your real soft self beneath.',
          },
          {
            label: 'the shift',
            moon: 13,
            text: 'Promising you the comfort of the space where you could cry in my arms every time.',
          },
          {
            label: 'the anchor',
            moon: 23,
            text: 'To be certain about that going forward, you are what I need in my life and nothing else.',
          },
        ]}
      />

      </Chapter>

      {/* ============ CHAPTER II — SHARED MEMORIES ============ */}
      <Chapter
        title="Shared Memories"
        epigraph="Moments that slowly became part of our story."
        className="memories"
      >

      <MoodCheck />
      <OddsSection />
      <ScatteredNotes />

      </Chapter>

      {/* ============ CHAPTER III — HIDDEN FEELINGS ============ */}
      <Chapter
        title="Hidden Feelings"
        epigraph="Things I don't say often enough, kept somewhere you have to look for them."
        className="feelings"
      >

      <section className="frosted">
        <h3>scratch to reveal</h3>
        <p className="lede">something i&apos;ve been holding for you</p>
        <ScratchCard />
        <p id="scratch-hint">use your finger or mouse to scratch</p>
      </section>

      <HoldToReveal />
      <ReasonsGenerator />

      </Chapter>

      {/* ============ CHAPTER IV — PROMISES ============ */}
      <Chapter
        title="Promises"
        epigraph="Commitments, hopes, and the things I'm sure of even when nothing else is."
        className="promises"
      >

      <PromiseJar />
      <Constellation />
      <AudioPlayer />

      </Chapter>

      {/* ============ CHAPTER V — DREAMS & FUTURE TOGETHER ============ */}
      <Chapter
        title="Dreams"
        epigraph="Future adventures, plans, and a story that keeps going past this page."
        className="dreams"
      >

      <ThingsToDoTimeline />

      <DaysMet />
      </Chapter>

      <BirthdaySection />

      <SiteFooter dawn>for you, my love</SiteFooter>
    </MainContent>
  );
}
