'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import AshibinaaPhoto from '@/public/photos/day-10-ashibinaa.webp';
import AshibinaaAbcMartPhoto from '@/public/photos/day-10-ashibinaa-abc.webp';
import AshibinaaSpacePhoto from '@/public/photos/day-10-ashibinaa-space.webp';
import AshibinaaTentPhoto from '@/public/photos/day-10-ashibinaa-tent.webp';
import AshibinaaTopPhoto from '@/public/photos/day-10-ashibinaa-top.webp';
import BlueSealPhoto from '@/public/photos/day-10-blue-seal.webp';
import BlueSealIcecreamPhoto from '@/public/photos/day-10-blue-seal-icecream.webp';
import BreakfastFood1Photo from '@/public/photos/day-10-breakfast-food-1.webp';
import BreakfastFood2Photo from '@/public/photos/day-10-breakfast-food-2.webp';
import BreweryPhoto from '@/public/photos/day-10-brewery.webp';
import BreweryExtractionPhoto from '@/public/photos/day-10-brewery-extraction.webp';
import BrewerySnakePhoto from '@/public/photos/day-10-brewery-snake.webp';
import CaveAnimalCrabPhoto from '@/public/photos/day-10-cave-animal-crab.webp';
import CaveAnimalDuskyPhoto from '@/public/photos/day-10-cave-animal-dusky.webp';
import CaveAnimalEelPhoto from '@/public/photos/day-10-cave-animal-eel.webp';
import CaveAnimalFlagtailPhoto from '@/public/photos/day-10-cave-animal-flagtail.webp';
import CaveAnimalPrawnPhoto from '@/public/photos/day-10-cave-animal-prawn.webp';
import CaveBoardPhoto from '@/public/photos/day-10-cave-board.webp';
import CaveBuddhaPhoto from '@/public/photos/day-10-cave-buddha.webp';
import CaveCaptureBoatPhoto from '@/public/photos/day-10-cave-capture-boat.webp';
import CaveCaptureNewsPhoto from '@/public/photos/day-10-cave-capture-news.webp';
import CaveCapturePosePhoto from '@/public/photos/day-10-cave-capture-pose.webp';
import CaveCaptureSmilePhoto from '@/public/photos/day-10-cave-capture-smile.webp';
import CaveDescendPhoto from '@/public/photos/day-10-cave-descend.webp';
import CaveEntrancePhoto from '@/public/photos/day-10-cave-entrance.webp';
import CaveExitEscalatorPhoto from '@/public/photos/day-10-cave-exit-escalator.webp';
import CaveExitWefiePhoto from '@/public/photos/day-10-cave-exit-wefie.webp';
import CaveKingPhoto from '@/public/photos/day-10-cave-king.webp';
import CaveMapPhoto from '@/public/photos/day-10-cave-map.webp';
import CaveNameRockPhoto from '@/public/photos/day-10-cave-name-rock.webp';
import CaveNameWallPhoto from '@/public/photos/day-10-cave-name-wall.webp';
import CaveSciencePhoto from '@/public/photos/day-10-cave-science.webp';
import CaveSilverPhoto from '@/public/photos/day-10-cave-silver.webp';
import CaveSpringPhoto from '@/public/photos/day-10-cave-spring.webp';
import CaveStairsPhoto from '@/public/photos/day-10-cave-stairs.webp';
import CaveStalactitesPhoto from '@/public/photos/day-10-cave-stalactites.webp';
import CaveStalagmitesPhoto from '@/public/photos/day-10-cave-stalagmites.webp';
import CaveStrawPhoto from '@/public/photos/day-10-cave-straw.webp';
import CaveTreePhoto from '@/public/photos/day-10-cave-tree.webp';
import CaveWalkwayPhoto from '@/public/photos/day-10-cave-walkway.webp';
import CaveWaterPhoto from '@/public/photos/day-10-cave-water.webp';
import CaveWaterfallPhoto from '@/public/photos/day-10-cave-waterfall.webp';
import ChinenBackBenchPhoto from '@/public/photos/day-10-chinen-back-bench.webp';
import ChinenBackSeaPhoto from '@/public/photos/day-10-chinen-back-sea.webp';
import ChinenFlowerPhoto from '@/public/photos/day-10-chinen-flower.webp';
import ChinenHappyEnglishPhoto from '@/public/photos/day-10-chinen-happy-english.webp';
import ChinenHappyJapanesePhoto from '@/public/photos/day-10-chinen-happy-japanese.webp';
import ChinenHeartDoublePhoto from '@/public/photos/day-10-chinen-heart-double.webp';
import ChinenHeartFlowerPhoto from '@/public/photos/day-10-chinen-heart-flower.webp';
import ChinenMisakiPhoto from '@/public/photos/day-10-chinen-misaki.webp';
import ChinenRoadPhoto from '@/public/photos/day-10-chinen-road.webp';
import ChinenStairsPhoto from '@/public/photos/day-10-chinen-stairs.webp';
import ChinenStonePhoto from '@/public/photos/day-10-chinen-stone.webp';
import ChinenStrongPhoto from '@/public/photos/day-10-chinen-strong.webp';
import ChinenTopviewPhoto from '@/public/photos/day-10-chinen-topview.webp';
import ChinenWaterPhoto from '@/public/photos/day-10-chinen-water.webp';
import IiasPhoto from '@/public/photos/day-10-iias.webp';
import ItomanPhoto from '@/public/photos/day-10-itoman.webp';
import ItomanFoodcourtPhoto from '@/public/photos/day-10-itoman-foodcourt.webp';
import ItomanMarket1Photo from '@/public/photos/day-10-itoman-market-1.webp';
import ItomanMarket2Photo from '@/public/photos/day-10-itoman-market-2.webp';
import ItomanOsakanayaPhoto from '@/public/photos/day-10-itoman-osakanaya.webp';
import ItomanOsakanayaSalmonPhoto from '@/public/photos/day-10-itoman-osakanaya-salmon.webp';
import ItomanRamenPhoto from '@/public/photos/day-10-itoman-ramen.webp';
import ItomanShopPhoto from '@/public/photos/day-10-itoman-shop.webp';
import MibaruBeachPhoto from '@/public/photos/day-10-mibaru-beach.webp';
import MibaruBoatPhoto from '@/public/photos/day-10-mibaru-boat.webp';
import MibaruBoatInteriorPhoto from '@/public/photos/day-10-mibaru-boat-interior.webp';
import MibaruBoatWefiePhoto from '@/public/photos/day-10-mibaru-boat-wefie.webp';
import MibaruOkinawaPhoto from '@/public/photos/day-10-mibaru-okinawa.webp';
import MibaruOkinawaTogetherPhoto from '@/public/photos/day-10-mibaru-okinawa-together.webp';
import MibaruRockPhoto from '@/public/photos/day-10-mibaru-rock.webp';
import MuseumPhoto from '@/public/photos/day-10-museum.webp';
import MuseumAnacondaPhoto from '@/public/photos/day-10-museum-anaconda.webp';
import MuseumAttackPhoto from '@/public/photos/day-10-museum-attack.webp';
import MuseumBatPhoto from '@/public/photos/day-10-museum-bat.webp';
import MuseumCrabPhoto from '@/public/photos/day-10-museum-crab.webp';
import MuseumFloatAreaPhoto from '@/public/photos/day-10-museum-float.webp';
import MuseumGlassPhoto from '@/public/photos/day-10-museum-glass.webp';
import MuseumHabuPhoto from '@/public/photos/day-10-museum-habu.webp';
import MuseumMongoosePhoto from '@/public/photos/day-10-museum-mongoose.webp';
import MuseumPythonPhoto from '@/public/photos/day-10-museum-python.webp';
import MuseumRockPhoto from '@/public/photos/day-10-museum-rock.webp';
import MuseumTortoisePhoto from '@/public/photos/day-10-museum-tortoise.webp';
import MuseumTurtlePhoto from '@/public/photos/day-10-museum-turtle.webp';
import MuseumUmbrellaPhoto from '@/public/photos/day-10-museum-umbrella.webp';
import OrchardEntrancePhoto from '@/public/photos/day-10-orchard-entrance.webp';
import OrchardPineapplePhoto from '@/public/photos/day-10-orchard-pineapple.webp';
import OrchardVanillaPhoto from '@/public/photos/day-10-orchard-vanilla.webp';
import SenagaPhoto from '@/public/photos/day-10-senaga.webp';
import SenagaAmpersandPhoto from '@/public/photos/day-10-senaga-ampersand.webp';
import SenagaCarPhoto from '@/public/photos/day-10-senaga-car.webp';
import SenagaCompassPhoto from '@/public/photos/day-10-senaga-compass.webp';
import SenagaEatPhoto from '@/public/photos/day-10-senaga-eat.webp';
import SenagaHeartPhoto from '@/public/photos/day-10-senaga-heart.webp';
import SenagaPineapplePhoto from '@/public/photos/day-10-senaga-pineapple.webp';
import SenagaPlaneAnaPhoto from '@/public/photos/day-10-senaga-plane-ana.webp';
import SenagaPlaneGrassPhoto from '@/public/photos/day-10-senaga-plane-grass.webp';
import SenagaPlanePeachPhoto from '@/public/photos/day-10-senaga-plane-peach.webp';
import SenagaPlaneSeaPhoto from '@/public/photos/day-10-senaga-plane-sea.webp';
import SenagaRockPhoto from '@/public/photos/day-10-senaga-rock.webp';
import SenagaStairsPhoto from '@/public/photos/day-10-senaga-stairs.webp';
import SenagaTerracePhoto from '@/public/photos/day-10-senaga-terrace.webp';
import SenagaWallPhoto from '@/public/photos/day-10-senaga-wall.webp';
import ShiawasePancakePhoto from '@/public/photos/day-10-shiawase-pancake.webp';
import ShiawaseShopPhoto from '@/public/photos/day-10-shiawase-shop.webp';
import SoraDogPhoto from '@/public/photos/day-10-sora-dog.webp';
import SoraNotePhoto from '@/public/photos/day-10-sora-note.webp';
import SushiroPhoto from '@/public/photos/day-10-sushiro.webp';
import SushiroBasilPhoto from '@/public/photos/day-10-sushiro-basil.webp';
import SushiroCroquettePhoto from '@/public/photos/day-10-sushiro-croquette.webp';
import SushiroEelAvocadoPhoto from '@/public/photos/day-10-sushiro-eel-avocado.webp';
import SushiroEelMayoPhoto from '@/public/photos/day-10-sushiro-eel-mayo.webp';
import SushiroEggPhoto from '@/public/photos/day-10-sushiro-egg.webp';
import SushiroFriesPhoto from '@/public/photos/day-10-sushiro-fries.webp';
import SushiroInariPhoto from '@/public/photos/day-10-sushiro-inari.webp';
import SushiroOysterPhoto from '@/public/photos/day-10-sushiro-oyster.webp';
import SushiroOysterFriedPhoto from '@/public/photos/day-10-sushiro-oyster-fried.webp';
import SushiroSalmonPhoto from '@/public/photos/day-10-sushiro-salmon.webp';
import SushiroScallopPhoto from '@/public/photos/day-10-sushiro-scallop.webp';
import SushiroTunaPhoto from '@/public/photos/day-10-sushiro-tuna.webp';
import UmikajiPhoto from '@/public/photos/day-10-umikaji.webp';
import UmikajiHealthPhoto from '@/public/photos/day-10-umikaji-health.webp';
import UmikajiTerraccePhoto from '@/public/photos/day-10-umikaji-terrace.webp';
import UmikajiTogetherPhoto from '@/public/photos/day-10-umikaji-together.webp';
import WorldEntrancePhoto from '@/public/photos/day-10-world-entrance.webp';
import WorldMapPhoto from '@/public/photos/day-10-world-map.webp';
import WorldShisaPhoto from '@/public/photos/day-10-world-shisa.webp';
import WorldShopPhoto from '@/public/photos/day-10-world-shop.webp';
import WorldShowPhoto from '@/public/photos/day-10-world-show.webp';
import WorldStatuePhoto from '@/public/photos/day-10-world-statue.webp';
import WorldStatueInfoPhoto from '@/public/photos/day-10-world-statue-info.webp';
import WorldTownPhoto from '@/public/photos/day-10-world-town.webp';
import WorldWelcomePhoto from '@/public/photos/day-10-world-welcome.webp';

export const ItineraryDay10 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="10"
          date="25 November 2026"
          title="Title"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[BreakfastFood1Photo, BreakfastFood2Photo]}
          classNames={{
            root: 'flex md:w-6/7',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            ChinenRoadPhoto,
            ChinenMisakiPhoto,
            ChinenTopviewPhoto,
            ChinenWaterPhoto,
            ChinenStonePhoto,
          ]}
          classNames={{
            root: 'grid-cols-11',
            thumbnails: [
              'col-span-4',
              'col-span-4',
              'col-span-4 row-start-2',
              'col-span-4 row-start-2',
              'col-span-3 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            ChinenHappyJapanesePhoto,
            ChinenHappyEnglishPhoto,
            ChinenStrongPhoto,
            ChinenFlowerPhoto,
            ChinenHeartDoublePhoto,
            ChinenHeartFlowerPhoto,
            ChinenStairsPhoto,
          ]}
          maxVisible={3}
          classNames={{
            root: 'grid-cols-24',
            thumbnails: [
              'col-span-8 row-span-2',
              'col-span-7 row-span-2',
              'col-span-9',
              'col-span-9',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[ChinenBackSeaPhoto, ChinenBackBenchPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            MibaruOkinawaPhoto,
            MibaruOkinawaTogetherPhoto,
            MibaruBeachPhoto,
            MibaruRockPhoto,
            MibaruBoatPhoto,
          ]}
          classNames={{
            root: 'grid-cols-24 md:w-4/5',
            thumbnails: [
              'col-span-13 row-span-3',
              'col-span-13 col-start-1 row-span-3',
              'col-span-11 col-start-14 row-span-2 row-start-1',
              'col-span-11 col-start-14 row-span-2 row-start-3',
              'col-span-11 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            MibaruBoatInteriorPhoto,
            MibaruBoatWefiePhoto,
            { type: 'video', src: 'day-10-mibaru-fish.mp4' },
            { type: 'video', src: 'day-10-mibaru-turtle.mp4' },
            { type: 'video', src: 'day-10-mibaru-depth.mp4' },
          ]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-13',
            thumbnails: ['col-span-3', 'col-span-7', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            WorldWelcomePhoto,
            WorldEntrancePhoto,
            WorldShisaPhoto,
            WorldMapPhoto,
          ]}
          classNames={{
            root: 'grid-cols-13 md:w-4/5',
            thumbnails: [
              'col-span-7 row-span-2',
              'col-span-7 row-span-2 row-start-3',
              'col-span-6 row-span-3',
              'col-span-6',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            CaveMapPhoto,
            CaveNameRockPhoto,
            CaveNameWallPhoto,
            CaveEntrancePhoto,
            CaveBoardPhoto,
            CaveStairsPhoto,
            CaveStalagmitesPhoto,
            CaveWalkwayPhoto,
            CaveKingPhoto,
            CaveSilverPhoto,
            CaveBuddhaPhoto,
            CaveDescendPhoto,
            CaveStalactitesPhoto,
            CaveSciencePhoto,
          ]}
          maxVisible={5}
          classNames={{
            root: 'grid-cols-11 md:w-4/5',
            thumbnails: [
              'col-span-5 row-span-3',
              'col-span-5 row-span-4 row-start-4',
              'col-span-3 row-span-7',
              'col-span-3 row-span-2',
              'col-span-3 row-span-3',
              'col-span-3 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            CaveWaterfallPhoto,
            CaveSpringPhoto,
            CaveStrawPhoto,
            { type: 'video', src: 'day-10-cave-drip.mp4' },
            CaveTreePhoto,
            CaveWaterPhoto,
          ]}
          classNames={{
            root: 'grid-cols-3',
            thumbnails: [
              'col-span-1',
              'row-start-2',
              'col-span-1',
              'row-start-2',
              'col-span-1',
              'row-start-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            CaveAnimalEelPhoto,
            CaveAnimalCrabPhoto,
            CaveAnimalFlagtailPhoto,
            CaveAnimalDuskyPhoto,
            CaveAnimalPrawnPhoto,
          ]}
          maxVisible={2}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            CaveCaptureBoatPhoto,
            CaveCaptureNewsPhoto,
            CaveCapturePosePhoto,
            CaveCaptureSmilePhoto,
          ]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-15',
            thumbnails: ['col-span-7', 'col-span-4', 'col-span-4'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[CaveExitEscalatorPhoto, CaveExitWefiePhoto]}
          classNames={{
            root: 'grid-cols-10 md:w-7/10',
            thumbnails: ['col-span-3', 'col-span-7'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            OrchardEntrancePhoto,
            OrchardVanillaPhoto,
            OrchardPineapplePhoto,
          ]}
          classNames={{
            root: 'grid-cols-11 md:w-7/10',
            thumbnails: [
              'col-span-7',
              'col-span-7 row-start-2',
              'col-span-4 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[WorldShopPhoto, BlueSealPhoto, BlueSealIcecreamPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[WorldTownPhoto, SoraDogPhoto, SoraNotePhoto]}
          classNames={{
            root: 'grid-cols-21',
            thumbnails: ['col-span-12', 'col-span-4', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[BreweryPhoto, BrewerySnakePhoto, BreweryExtractionPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[WorldShowPhoto]}
          classNames={{ root: 'md:w-7/10' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[WorldStatuePhoto, WorldStatueInfoPhoto]}
          classNames={{
            root: 'grid-cols-15 md:w-7/10',
            thumbnails: ['col-span-4', 'col-span-11'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            MuseumPhoto,
            { type: 'video', src: 'day-10-museum-snake.mp4' },
            MuseumGlassPhoto,
            { type: 'video', src: 'day-10-museum-machine.mp4' },
            MuseumAttackPhoto,
            MuseumRockPhoto,
            MuseumBatPhoto,
            MuseumHabuPhoto,
            MuseumAnacondaPhoto,
            MuseumPythonPhoto,
            MuseumTurtlePhoto,
            MuseumMongoosePhoto,
            MuseumTortoisePhoto,
            MuseumFloatAreaPhoto,
            MuseumUmbrellaPhoto,
            MuseumCrabPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[ItomanPhoto, ItomanFoodcourtPhoto, ItomanRamenPhoto]}
          classNames={{
            root: 'grid-cols-13',
            thumbnails: [
              'col-span-9 row-span-3',
              'col-span-4',
              'col-span-4 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[ItomanShopPhoto, ItomanMarket1Photo, ItomanMarket2Photo]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            ItomanOsakanayaPhoto,
            ItomanOsakanayaSalmonPhoto,
            { type: 'video', src: 'day-10-itoman-osakanaya.mp4' },
          ]}
          classNames={{
            root: 'grid-cols-5 md:w-7/10',
            thumbnails: [
              'col-span-3',
              'col-span-3 row-start-2',
              'col-span-2 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SenagaPhoto, SenagaStairsPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[ShiawaseShopPhoto, ShiawasePancakePhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SenagaCarPhoto, SenagaEatPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SenagaTerracePhoto,
            SenagaWallPhoto,
            SenagaAmpersandPhoto,
            SenagaHeartPhoto,
            SenagaPineapplePhoto,
          ]}
          classNames={{
            root: 'grid-cols-4',
            thumbnails: [
              'col-span-2 row-span-2',
              'row-start-3',
              'row-start-3',
              'row-span-3',
              'row-span-3',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            UmikajiPhoto,
            UmikajiTerraccePhoto,
            UmikajiHealthPhoto,
            UmikajiTogetherPhoto,
          ]}
          classNames={{
            root: 'grid-cols-25',
            thumbnails: [
              'col-span-14 row-span-2',
              'col-span-7',
              'col-span-7',
              'col-span-4 col-start-22 row-span-2 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SenagaPlaneGrassPhoto,
            SenagaPlaneSeaPhoto,
            SenagaPlanePeachPhoto,
            SenagaPlaneAnaPhoto,
            { type: 'video', src: 'day-10-senaga-jet.mp4' },
          ]}
          classNames={{
            root: 'grid-cols-14',
            thumbnails: [
              'col-span-3 row-span-3',
              'col-span-3',
              'col-span-3',
              'col-span-3',
              'col-span-8 col-start-7 row-span-3 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SenagaCompassPhoto, SenagaRockPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            AshibinaaPhoto,
            AshibinaaTopPhoto,
            AshibinaaTentPhoto,
            AshibinaaSpacePhoto,
            AshibinaaAbcMartPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid items={[IiasPhoto]} classNames={{ root: 'md:w-7/10' }} />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SushiroPhoto,
            SushiroEelMayoPhoto,
            SushiroEelAvocadoPhoto,
            SushiroSalmonPhoto,
            SushiroInariPhoto,
            SushiroOysterFriedPhoto,
            SushiroOysterPhoto,
            SushiroBasilPhoto,
            SushiroTunaPhoto,
            SushiroScallopPhoto,
            SushiroEggPhoto,
            SushiroCroquettePhoto,
            SushiroFriesPhoto,
          ]}
          classNames={{
            root: 'grid-cols-6',
            thumbnails: ['col-span-3 row-span-2'],
          }}
        />
      </PageSection>
    </div>
  );
};
