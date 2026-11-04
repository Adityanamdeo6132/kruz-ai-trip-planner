import Hero from "./_components/Hero";
import { PopularCityList } from "./_components/PopularCityList";
import GlobalMap from "./_components/GlobalMap";

export default function Home() {
  return (
    <div>
      <Hero />
      <GlobalMap />
      <PopularCityList />
    </div>
  );
}