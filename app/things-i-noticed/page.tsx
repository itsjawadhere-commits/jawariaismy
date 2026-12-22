import MainContent from '../components/MainContent';
import MemoryJar from '../components/MemoryJar';
import SiteFooter from '../components/SiteFooter';

export default function ThingsINoticed() {
  return (
    <MainContent>
      <div className="page">
        <MemoryJar />
      </div>
      <SiteFooter>cannot wait to meet you again to add more things</SiteFooter>
    </MainContent>
  );
}
