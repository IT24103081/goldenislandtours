import { useEffect, useState } from 'react';
import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import HeroSlider from '../components/HeroSlider.jsx';
import Splash from '../components/Splash.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { tripDetailsData } from '../data/tripDetails.js';

// Details section shown for each day; every other day (including unknown ones) shows the generic section.
const SECTION_FOR_DAY = { '01': 'galle', '02': 'udawalawe', '03': 'yala', '04': 'arugamBay', '05': 'polonnaruwa' };
const HERO_FOR_DAY = {
  '01': 'galleHeroSlider',
  '02': 'udawalaweHeroSlider',
  '03': 'yalaHeroSlider',
  '04': 'arugamBayHeroSlider',
  '05': 'polonnaruwaHeroSlider',
  '06': 'habaranaHeroSlider',
  '07': 'sigiriyaDambullaHeroSlider',
  '08': 'anuradhapuraHeroSlider',
  '09': 'kandyHeroSlider',
  10: 'nuwaraEliyaHeroSlider',
  11: 'ellaHeroSlider',
  12: 'ellaAdventureHeroSlider',
  13: 'haputaleBalangodaHeroSlider',
  14: 'negomboHeroSlider',
};
const lookup = (table, key) => (Object.hasOwn(table, key) ? table[key] : undefined);

// classList.add/remove('hidden') on the shipped class string; `hide` null keeps it as shipped.
const toggleHidden = (base, hide) => {
  const tokens = [...new Set(base.split(' ').filter(Boolean))];
  if (hide === null) return base;
  if (hide) return (tokens.includes('hidden') ? tokens : [...tokens, 'hidden']).join(' ');
  return tokens.filter((t) => t !== 'hidden').join(' ');
};

const Items = ({ items }) => (items || []).map((item, i) => <li key={i}>{item}</li>);
const Plan = ({ plan }) =>
  plan ? (
    <>
      <h3>{plan.title}</h3>
      <ul>
        <Items items={plan.items} />
      </ul>
    </>
  ) : null;
const overviewText = (detail) => detail && (detail.overview || detail.description);

export function Head() {
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="Cache-Control" content="max-age=86400" />
      <title>{'Trip Details - Golden Island Tours'}</title>
      <link rel="icon" href="assets/favicon.ico" type="image/x-icon" />
      <link rel="stylesheet" href="css/styles.css" />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        integrity="sha512-iecdLmaskl7CVJkEZSMUkrQ6usknVUVc95lQY4VsJxQbtlivZg/JCecNPYYcSFcX1fBZM97GPVSvgwYO6CGaYVA=="
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />
    </>
  );
}

export default function Page() {
  // null until the URL is read, so the first render is the HTML as shipped; then ?day= (default '01').
  const [day, setDay] = useState(null);
  useEffect(() => {
    setDay(new URLSearchParams(window.location.search).get('day') || '01');
  }, []);
  // Unknown days use day 01's content.
  const detail = day && (lookup(tripDetailsData, day) || tripDetailsData['01']);
  const section = day && (lookup(SECTION_FOR_DAY, day) || 'generic');
  const heroSlider = day && lookup(HERO_FOR_DAY, day);
  const hide = (name) => (day ? section !== name : null);
  // The day's content for the section that shows it, otherwise null.
  const shown = (name) => (section === name ? detail : null);
  const galle = shown('galle');
  const generic = shown('generic');
  const galleryItems = generic && (generic.galleryItems || []);

  return (
    <>
      <Splash />
      <Header active="tours" dropdownActive="tours" phone2={['tel:+94740910780', '+94 740910780']} />
      <main className="trip-details-page">
        <HeroSlider
          id="galleHeroSlider"
          aria-label="Galle slideshow"
          indicatorsId="galleHeroIndicators"
          active={heroSlider === 'galleHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Galle slide 1"
              ></button>{' '}
              <button type="button" className="kandy-indicator" data-index="1" aria-label="Galle slide 2"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="2" aria-label="Galle slide 3"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="3" aria-label="Galle slide 4"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="4" aria-label="Galle slide 5"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="5" aria-label="Galle slide 6"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="6" aria-label="Galle slide 7"></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{ backgroundImage: "url('assets/images/Galle/Gemini_Generated_Image_6m4b476m4b476m4b.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/Galle/Gemini_Generated_Image_j0d203j0d203j0d2.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/Galle/Gemini_Generated_Image_ohonk5ohonk5ohon.webp')" }}
          ></div>
          <div className="kandy-slide" style={{ backgroundImage: "url('assets/images/Galle/kottu.webp')" }}></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/Galle/srilankabeaches6.jpg.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/Galle/whale-watching-galle-sri-lanka.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/Galle/zoshua-colah-O0YmMPG56KI-unsplash.webp')" }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="anuradhapuraHeroSlider"
          aria-label="Anuradhapura slideshow"
          indicatorsId="anuradhapuraHeroIndicators"
          active={heroSlider === 'anuradhapuraHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Anuradhapura slide 1"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="1"
                aria-label="Anuradhapura slide 2"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="2"
                aria-label="Anuradhapura slide 3"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="3"
                aria-label="Anuradhapura slide 4"
              ></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{ backgroundImage: "url('assets/images/anuradhapura/anuradhapura1.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/anuradhapura/anuradhapura2.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/anuradhapura/Gemini_Generated_Image_2jewxq2jewxq2jew.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/anuradhapura/anuradhapura-whatsapp.webp')" }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="udawalaweHeroSlider"
          aria-label="Udawalawe slideshow"
          indicatorsId="udawalaweHeroIndicators"
          active={heroSlider === 'udawalaweHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Udawalawe slide 1"
              ></button>{' '}
              <button type="button" className="kandy-indicator" data-index="1" aria-label="Udawalawe slide 2"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="2" aria-label="Udawalawe slide 3"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="3" aria-label="Udawalawe slide 4"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="4" aria-label="Udawalawe slide 5"></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{ backgroundImage: "url('assets/images/udawalawa/udawala1.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/udawalawa/udawalawa.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/udawalawa/Gemini_Generated_Image_5poxrf5poxrf5pox.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/udawalawa/Gemini_Generated_Image_6aw00j6aw00j6aw0.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/udawalawa/Gemini_Generated_Image_uh0hs0uh0hs0uh0h.webp')" }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="yalaHeroSlider"
          aria-label="Yala slideshow"
          indicatorsId="yalaHeroIndicators"
          active={heroSlider === 'yalaHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Yala slide 1"
              ></button>{' '}
              <button type="button" className="kandy-indicator" data-index="1" aria-label="Yala slide 2"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="2" aria-label="Yala slide 3"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="3" aria-label="Yala slide 4"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="4" aria-label="Yala slide 5"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="5" aria-label="Yala slide 6"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="6" aria-label="Yala slide 7"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="7" aria-label="Yala slide 8"></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{ backgroundImage: "url('assets/images/yala/Gemini_Generated_Image_ghz27dghz27dghz2.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/yala/Gemini_Generated_Image_m79dgkm79dgkm79d.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/yala/geoff-brooks-3TwThGdEUZA-unsplash.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/yala/mahesh-prabahath-J9H0_zTJerE-unsplash.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/yala/pexels-freestockpro-321525.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/yala/pexels-hussain-niyaz-124838210-26673799.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/yala/pexels-rajee-kumar-1029496084-33130315.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/yala/udara-karunarathna-MXY2UUe1C4g-unsplash.webp')" }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="polonnaruwaHeroSlider"
          aria-label="Polonnaruwa slideshow"
          indicatorsId="polonnaruwaHeroIndicators"
          active={heroSlider === 'polonnaruwaHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Polonnaruwa slide 1"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="1"
                aria-label="Polonnaruwa slide 2"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="2"
                aria-label="Polonnaruwa slide 3"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="3"
                aria-label="Polonnaruwa slide 4"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="4"
                aria-label="Polonnaruwa slide 5"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="5"
                aria-label="Polonnaruwa slide 6"
              ></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{
              backgroundImage: "url('assets/images/polonnaruwa/birendra-padmaperuma-NjELNF_q4UY-unsplash.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/polonnaruwa/Gemini_Generated_Image_312zzw312zzw312z.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/polonnaruwa/Gemini_Generated_Image_g2rf0ng2rf0ng2rf.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage:
                "url('assets/images/polonnaruwa/pexels-chathura-anuradha-subasinghe-599124-13764963.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/polonnaruwa/rathna-deepaya-KkDMH8GaDaQ-unsplash.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/polonnaruwa/vlada-x5Ltr_cAKis-unsplash.webp')" }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="habaranaHeroSlider"
          aria-label="Habarana slideshow"
          indicatorsId="habaranaHeroIndicators"
          active={heroSlider === 'habaranaHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Habarana slide 1"
              ></button>{' '}
              <button type="button" className="kandy-indicator" data-index="1" aria-label="Habarana slide 2"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="2" aria-label="Habarana slide 3"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="3" aria-label="Habarana slide 4"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="4" aria-label="Habarana slide 5"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="5" aria-label="Habarana slide 6"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="6" aria-label="Habarana slide 7"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="7" aria-label="Habarana slide 8"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="8" aria-label="Habarana slide 9"></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{
              backgroundImage: "url('assets/images/habarana/pexels-buddh-sharan-sahu-2109761-13436699.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/habarana/pexels-dana-cruz-364767400-14697225.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/habarana/pexels-inguaribile-viaggiatore-8806145-7015742.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/habarana/pexels-ralfsziigurs-20321536.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/habarana/pexels-renjith-tomy-pkm-138432405-11466145.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/habarana/pexels-thilina-alagiyawanna-3266092-36872965.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/habarana/sheila-c-FQi-RnPG92M-unsplash.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/habarana/sidath-vimukthi-BGOgOmCjOa8-unsplash.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/habarana/sidath-vimukthi-D-FgHtULVyc-unsplash.webp')" }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="sigiriyaDambullaHeroSlider"
          aria-label="Sigiriya and Dambulla slideshow"
          indicatorsId="sigiriyaDambullaHeroIndicators"
          active={heroSlider === 'sigiriyaDambullaHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Sigiriya slide 1"
              ></button>{' '}
              <button type="button" className="kandy-indicator" data-index="1" aria-label="Sigiriya slide 2"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="2" aria-label="Sigiriya slide 3"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="3" aria-label="Sigiriya slide 4"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="4" aria-label="Sigiriya slide 5"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="5" aria-label="Sigiriya slide 6"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="6" aria-label="Sigiriya slide 7"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="7" aria-label="Sigiriya slide 8"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="8" aria-label="Sigiriya slide 9"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="9" aria-label="Sigiriya slide 10"></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{ backgroundImage: "url('assets/images/sigiriya-dambulla/seegiriya.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/sigiriya-dambulla/agnieszka-stankiewicz-bkfBxbI7a1g-unsplash.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/sigiriya-dambulla/filiz-elaerts-TSNwuN9IdOk-unsplash.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/sigiriya-dambulla/Gemini_Generated_Image_8lee3p8lee3p8lee.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/sigiriya-dambulla/Gemini_Generated_Image_dmw1kedmw1kedmw1.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/sigiriya-dambulla/matt-dany-1ul4-hqm48M-unsplash.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage:
                "url('assets/images/sigiriya-dambulla/pexels-harsha-samaranayake-303340503-13391116.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/sigiriya-dambulla/pexels-kseniya-buraya-124360874-10610942.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/sigiriya-dambulla/pexels-sofiia-asmi-3378970-31828036.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/sigiriya-dambulla/pexels-ven-vijaya-1243576398-23229191.webp')",
            }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="kandyHeroSlider"
          aria-label="Kandy full screen slideshow"
          indicatorsId="kandyHeroIndicators"
          active={heroSlider === 'kandyHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Kandy slide 1"
              ></button>{' '}
              <button type="button" className="kandy-indicator" data-index="1" aria-label="Kandy slide 2"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="2" aria-label="Kandy slide 3"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="3" aria-label="Kandy slide 4"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="4" aria-label="Kandy slide 5"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="5" aria-label="Kandy slide 6"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="6" aria-label="Kandy slide 7"></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{ backgroundImage: "url('assets/images/kandy/kandy-2.webp')" }}
          ></div>
          <div className="kandy-slide" style={{ backgroundImage: "url('assets/images/kandy/Kandy-04.webp')" }}></div>
          <div className="kandy-slide" style={{ backgroundImage: "url('assets/images/kandy/kandy5.webp')" }}></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/kandy/Visit-Ramboda-Falls-2.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/kandy/Gemini_Generated_Image_lm2rlilm2rlilm2r.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/kandy/Gemini_Generated_Image_5oohdx5oohdx5ooh.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/kandy/Gemini_Generated_Image_3kpblz3kpblz3kpb.webp')" }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="arugamBayHeroSlider"
          aria-label="Arugam Bay slideshow"
          indicatorsId="arugamBayHeroIndicators"
          active={heroSlider === 'arugamBayHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Arugam Bay slide 1"
              ></button>{' '}
              <button type="button" className="kandy-indicator" data-index="1" aria-label="Arugam Bay slide 2"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="2" aria-label="Arugam Bay slide 3"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="3" aria-label="Arugam Bay slide 4"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="4" aria-label="Arugam Bay slide 5"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="5" aria-label="Arugam Bay slide 6"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="6" aria-label="Arugam Bay slide 7"></button>
            </>
          }
        >
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/arugam-bay/arugam2.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/arugam-bay/arugam3.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/arugam-bay/arugam5.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/arugam-bay/arugam7.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/arugam-bay/Gemini_Generated_Image_3gzt4s3gzt4s3gzt.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/arugam-bay/Gemini_Generated_Image_amlbjsamlbjsamlb.webp')",
            }}
          ></div>
          <div
            className="kandy-slide active"
            style={{
              backgroundImage: "url('assets/images/arugam-bay/Gemini_Generated_Image_yjcpokyjcpokyjcp.webp')",
            }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="ellaHeroSlider"
          aria-label="Ella slideshow"
          indicatorsId="ellaHeroIndicators"
          active={heroSlider === 'ellaHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Ella slide 1"
              ></button>{' '}
              <button type="button" className="kandy-indicator" data-index="1" aria-label="Ella slide 2"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="2" aria-label="Ella slide 3"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="3" aria-label="Ella slide 4"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="4" aria-label="Ella slide 5"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="5" aria-label="Ella slide 6"></button>
            </>
          }
        >
          <div className="kandy-slide active" style={{ backgroundImage: "url('assets/images/ella/ella1.webp')" }}></div>
          <div className="kandy-slide" style={{ backgroundImage: "url('assets/images/ella/ella3.webp')" }}></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/ella/Gemini_Generated_Image_1f27zh1f27zh1f27.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/ella/Gemini_Generated_Image_420c9a420c9a420c.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/ella/Gemini_Generated_Image_6f5ukr6f5ukr6f5u.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/ella/Gemini_Generated_Image_8fpcxn8fpcxn8fpc.webp')" }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="ellaAdventureHeroSlider"
          aria-label="Ella adventure slideshow"
          indicatorsId="ellaAdventureHeroIndicators"
          active={heroSlider === 'ellaAdventureHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Ella adventure slide 1"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="1"
                aria-label="Ella adventure slide 2"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="2"
                aria-label="Ella adventure slide 3"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="3"
                aria-label="Ella adventure slide 4"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="4"
                aria-label="Ella adventure slide 5"
              ></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{ backgroundImage: "url('assets/images/ella-adventure/alladd3.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/ella-adventure/Gemini_Generated_Image_f31msdf31msdf31m.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/ella-adventure/Gemini_Generated_Image_lkuasblkuasblkua.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/ella-adventure/Gemini_Generated_Image_v4ll7pv4ll7pv4ll.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/ella-adventure/Gemini_Generated_Image_zex8fyzex8fyzex8.webp')",
            }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="haputaleBalangodaHeroSlider"
          aria-label="Haputale and Balangoda slideshow"
          indicatorsId="haputaleBalangodaHeroIndicators"
          active={heroSlider === 'haputaleBalangodaHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Haputale Balangoda slide 1"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="1"
                aria-label="Haputale Balangoda slide 2"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="2"
                aria-label="Haputale Balangoda slide 3"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="3"
                aria-label="Haputale Balangoda slide 4"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="4"
                aria-label="Haputale Balangoda slide 5"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="5"
                aria-label="Haputale Balangoda slide 6"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="6"
                aria-label="Haputale Balangoda slide 7"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="7"
                aria-label="Haputale Balangoda slide 8"
              ></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{ backgroundImage: "url('assets/images/haputale-balangoda/balango4.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/haputale-balangoda/blango2.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/haputale-balangoda/Gemini_Generated_Image_28ev2s28ev2s28ev.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/haputale-balangoda/Gemini_Generated_Image_jsukdfjsukdfjsuk.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/haputale-balangoda/Gemini_Generated_Image_m3y6o3m3y6o3m3y6.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/haputale-balangoda/Gemini_Generated_Image_sxd7u9sxd7u9sxd7.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/haputale-balangoda/Gemini_Generated_Image_t0iftmt0iftmt0if.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/haputale-balangoda/haputhale%208.webp')" }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="negomboHeroSlider"
          aria-label="Negombo slideshow"
          indicatorsId="negomboHeroIndicators"
          active={heroSlider === 'negomboHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Negombo slide 1"
              ></button>{' '}
              <button type="button" className="kandy-indicator" data-index="1" aria-label="Negombo slide 2"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="2" aria-label="Negombo slide 3"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="3" aria-label="Negombo slide 4"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="4" aria-label="Negombo slide 5"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="5" aria-label="Negombo slide 6"></button>{' '}
              <button type="button" className="kandy-indicator" data-index="6" aria-label="Negombo slide 7"></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{
              backgroundImage: "url('assets/images/negombo-end-of-tour/florian-wehde-szpz0b1Q6IE-unsplash.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/negombo-end-of-tour/Gemini_Generated_Image_lsows6lsows6lsow.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/negombo-end-of-tour/Gemini_Generated_Image_pb4lwdpb4lwdpb4l.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/negombo-end-of-tour/negambo1.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/negombo-end-of-tour/recal-media-ueBIGLmiI5A-unsplash.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/negombo-end-of-tour/sheila-c-F_lmtD0buXE-unsplash.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/negombo-end-of-tour/sheila-c-guUpuH7Tgr8-unsplash.webp')" }}
          ></div>
        </HeroSlider>
        <HeroSlider
          id="nuwaraEliyaHeroSlider"
          aria-label="Nuwara Eliya slideshow"
          indicatorsId="nuwaraEliyaHeroIndicators"
          active={heroSlider === 'nuwaraEliyaHeroSlider'}
          indicators={
            <>
              <button
                type="button"
                className="kandy-indicator active"
                data-index="0"
                aria-label="Nuwara Eliya slide 1"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="1"
                aria-label="Nuwara Eliya slide 2"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="2"
                aria-label="Nuwara Eliya slide 3"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="3"
                aria-label="Nuwara Eliya slide 4"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="4"
                aria-label="Nuwara Eliya slide 5"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="5"
                aria-label="Nuwara Eliya slide 6"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="6"
                aria-label="Nuwara Eliya slide 7"
              ></button>{' '}
              <button
                type="button"
                className="kandy-indicator"
                data-index="7"
                aria-label="Nuwara Eliya slide 8"
              ></button>
            </>
          }
        >
          <div
            className="kandy-slide active"
            style={{
              backgroundImage: "url('assets/images/nuwara-eliya/Gemini_Generated_Image_52rvji52rvji52rv.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/nuwara-eliya/Gemini_Generated_Image_6m05cv6m05cv6m05.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/nuwara-eliya/Gemini_Generated_Image_fcotqxfcotqxfcot.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/nuwara-eliya/Gemini_Generated_Image_lqj0oblqj0oblqj0.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/nuwara-eliya/Gemini_Generated_Image_uhe9rxuhe9rxuhe9.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{ backgroundImage: "url('assets/images/nuwara-eliya/nuwaraeliya8.webp')" }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/nuwara-eliya/Gemini_Generated_Image_yo03wayo03wayo03.webp')",
            }}
          ></div>
          <div
            className="kandy-slide"
            style={{
              backgroundImage: "url('assets/images/nuwara-eliya/pexels-thilina-alagiyawanna-3266092-36847129.webp')",
            }}
          ></div>
        </HeroSlider>
        <section className={toggleHidden('container trip-details-grid hidden', hide('galle'))} id="galleTourDetails">
          <article className="trip-card">
            <h2>Tour Overview</h2>
            <p id="galleTourOverview">{overviewText(shown('galle'))}</p>
            <ul id="galleQuickFacts" className="trip-highlights-list">
              {shown('galle') && <Items items={shown('galle').quickFacts} />}
            </ul>
          </article>
          <article className="trip-card">
            <h2>Day 1 Plan</h2>
            <div className="trip-plan" data-galle-day-plan="">
              {galle && <Plan plan={galle.dayPlans?.[0]} />}
            </div>
          </article>
          <article className="trip-card">
            <h2>Day 2 Plan</h2>
            <div className="trip-plan" data-galle-day-plan="">
              {galle && <Plan plan={galle.dayPlans?.[1]} />}
            </div>
          </article>
          <article className="trip-card">
            <h2>Day 1 Gallery | Galle Fort, Beaches, and Peace Pagoda</h2>
            <div className="galle-gallery-grid">
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Galle/day-1-2-gallery/Galle%20Fort%20charm,%20sea%20views,%20and%20lively%20surroundings.webp"
                  alt="Galle Fort streets and sea views"
                />
                <figcaption>Galle Fort charm, sea views, and lively surroundings</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Galle/day-1-2-gallery/Relaxed%20beach%20time%20at%20Unawatuna%20or%20Jungle%20Beach.webp"
                  alt="Unawatuna or Jungle Beach waters"
                />
                <figcaption>Relaxed beach time at Unawatuna or Jungle Beach</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Galle/day-1-2-gallery/Quiet%20evening%20views%20from%20Japanese%20Peace%20Pagoda.webp"
                  alt="Japanese Peace Pagoda coastline"
                />
                <figcaption>Quiet evening views from Japanese Peace Pagoda</figcaption>
              </figure>
            </div>
          </article>
          <article className="trip-card">
            <h2>Day 2 Gallery | Turtles, Koggala Lake, and Coastal Culture</h2>
            <div className="galle-gallery-grid">
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Galle/day-1-2-gallery/Sea%20turtle%20learning%20experience%20at%20Habaraduwa.webp"
                  alt="Habaraduwa turtle hatchery experience"
                />
                <figcaption>Sea turtle learning experience at Habaraduwa</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Galle/day-1-2-gallery/Relaxing%20Koggala%20Lake%20ride%20through%20mangroves.webp"
                  alt="Koggala Lake scenic boat ride"
                />
                <figcaption>Relaxing Koggala Lake ride through mangroves</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/Galle/day-1-2-gallery/Traditional%20stick%20fishing%20along%20the%20southern%20coast.webp"
                  alt="Traditional stick fishing in southern coast"
                />
                <figcaption>Traditional stick fishing along the southern coast</figcaption>
              </figure>
            </div>
          </article>
          <article className="trip-card">
            <h2>Villa &amp; Meals</h2>
            <div id="galleStayPlan" className="trip-plan">
              {shown('galle') && (
                <ul>
                  <Items items={shown('galle').stayPlan} />
                </ul>
              )}
            </div>
            <div id="galleMealPlan" className="trip-plan trip-plan-spaced">
              {shown('galle') && (
                <ul>
                  <Items items={shown('galle').mealPlan} />
                </ul>
              )}
            </div>
          </article>
          <div className="trip-actions">
            <a href="tours.html" className="btn-primary">
              Back To Tours
            </a>
          </div>
        </section>
        <section
          className={toggleHidden('container trip-details-grid hidden', hide('udawalawe'))}
          id="udawalaweTourDetails"
        >
          <article className="trip-card">
            <h2>Tour Overview</h2>
            <p id="udawalaweTourOverview">{overviewText(shown('udawalawe'))}</p>
            <ul id="udawalaweQuickFacts" className="trip-highlights-list">
              {shown('udawalawe') && <Items items={shown('udawalawe').quickFacts} />}
            </ul>
          </article>
          <article className="trip-card">
            <h2>Day Plan</h2>
            <div className="trip-plan" id="udawalaweDayPlan">
              {shown('udawalawe') && <Plan plan={shown('udawalawe').dayPlans?.[0]} />}
            </div>
          </article>
          <article className="trip-card">
            <h2>Day 2 Gallery | Safari and Nature Stay</h2>
            <div className="galle-gallery-grid">
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/udawalawa/day-2-gallery/Birdlife%20and%20wetland%20views%20during%20the%20safari.webp"
                  alt="Birdlife over Udawalawe wetlands"
                />
                <figcaption>Large flocks of waterbirds gathered around Udawalawe wetlands</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/udawalawa/day-2-gallery/Classic%20safari%20wildlife%20moment%20from%20the%20Udawalawe%20region.webp"
                  alt="Elephant and wildlife around Udawalawe water edge"
                />
                <figcaption>Classic Udawalawe wildlife scene with elephants near the water</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/udawalawa/day-2-gallery/Morning%20safari%20through%20Udawalawe%20National%20Park.webp"
                  alt="Guests viewing elephants during morning safari"
                />
                <figcaption>Memorable morning safari moments with close elephant sightings</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/udawalawa/day-2-gallery/Open%20safari%20trails%20and%20scenic%20park%20landscapes.webp"
                  alt="Safari jeeps on Udawalawe trail"
                />
                <figcaption>Open jeep convoy moving through wide Udawalawe safari tracks</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/udawalawa/day-2-gallery/Relaxed%20villa%20atmosphere%20near%20the%20udawalawe%20park.webp"
                  alt="Villa and pool stay near Udawalawe"
                />
                <figcaption>Comfortable villa retreat with pool near Udawalawe National Park</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/udawalawa/day-2-gallery/udawalawe.webp"
                  alt="Rare big cat sighting during safari"
                />
                <figcaption>Rare predator sighting that adds thrill to the safari experience</figcaption>
              </figure>
            </div>
          </article>
          <article className="trip-card">
            <h2>Villa &amp; Meals</h2>
            <div id="udawalaweStayPlan" className="trip-plan">
              {shown('udawalawe') && (
                <ul>
                  <Items items={shown('udawalawe').stayPlan} />
                </ul>
              )}
            </div>
            <div id="udawalaweMealPlan" className="trip-plan trip-plan-spaced">
              {shown('udawalawe') && (
                <ul>
                  <Items items={shown('udawalawe').mealPlan} />
                </ul>
              )}
            </div>
          </article>
          <div className="trip-actions">
            <a href="tours.html" className="btn-primary">
              Back To Tours
            </a>
          </div>
        </section>
        <section className={toggleHidden('container trip-details-grid hidden', hide('yala'))} id="yalaTourDetails">
          <article className="trip-card">
            <h2>Tour Overview</h2>
            <p id="yalaTourOverview">{overviewText(shown('yala'))}</p>
            <ul id="yalaQuickFacts" className="trip-highlights-list">
              {shown('yala') && <Items items={shown('yala').quickFacts} />}
            </ul>
          </article>
          <article className="trip-card">
            <h2>Day Plan</h2>
            <div className="trip-plan" id="yalaDayPlan">
              {shown('yala') && <Plan plan={shown('yala').dayPlans?.[0]} />}
            </div>
          </article>
          <article className="trip-card">
            <h2>Day 3 Gallery | Yala Safari Experience</h2>
            <div className="galle-gallery-grid">
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/yala/day-3-gallery/Safari%20drives%20through%20Yala%27s%20open%20tracks%20and%20wilderness.webp"
                  alt="Yala safari jeep route"
                />
                <figcaption>Safari drives through Yala's open tracks and wilderness</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/yala/day-3-gallery/Prime%20leopard%20country%20in%20one%20of%20Sri%20Lanka%27s%20top%20wildlife%20parks.webp"
                  alt="Leopard habitat in Yala"
                />
                <figcaption>Prime leopard country in one of Sri Lanka's top wildlife parks</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/yala/day-3-gallery/Elephants%20and%20other%20wildlife%20seen%20in%20natural%20surroundings.webp"
                  alt="Elephants and wildlife in Yala"
                />
                <figcaption>Elephants and other wildlife seen in natural surroundings</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/yala/day-3-gallery/Wetland%20and%20birdlife%20moments%20during%20the%20safari%20experience.webp"
                  alt="Birdlife and wetlands in Yala"
                />
                <figcaption>Wetland and birdlife moments during the safari experience</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/yala/day-3-gallery/Peaceful%20eco-friendly%20hotels%20stay%20close%20to%20Yala%20National%20Park.webp"
                  alt="Yala eco villa stay"
                />
                <figcaption>Peaceful eco-friendly hotel stay close to Yala National Park</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/yala/day-3-gallery/Calm%20evening%20atmosphere%20after%20a%20thrilling%20safari%20day.webp"
                  alt="Evening wilderness atmosphere near Yala"
                />
                <figcaption>Calm evening atmosphere after a thrilling safari day</figcaption>
              </figure>
            </div>
          </article>
          <article className="trip-card">
            <h2>Villa &amp; Meals</h2>
            <div id="yalaStayPlan" className="trip-plan">
              {shown('yala') && (
                <ul>
                  <Items items={shown('yala').stayPlan} />
                </ul>
              )}
            </div>
            <div id="yalaMealPlan" className="trip-plan trip-plan-spaced">
              {shown('yala') && (
                <ul>
                  <Items items={shown('yala').mealPlan} />
                </ul>
              )}
            </div>
          </article>
          <div className="trip-actions">
            <a href="tours.html" className="btn-primary">
              Back To Tours
            </a>
          </div>
        </section>
        <section
          className={toggleHidden('container trip-details-grid hidden', hide('polonnaruwa'))}
          id="polonnaruwaTourDetails"
        >
          <article className="trip-card">
            <h2>Tour Overview</h2>
            <p id="polonnaruwaTourOverview">{overviewText(shown('polonnaruwa'))}</p>
            <ul id="polonnaruwaQuickFacts" className="trip-highlights-list">
              {shown('polonnaruwa') && <Items items={shown('polonnaruwa').quickFacts} />}
            </ul>
          </article>
          <article className="trip-card">
            <h2>Day Plan</h2>
            <div className="trip-plan" id="polonnaruwaDayPlan">
              {shown('polonnaruwa') && <Plan plan={shown('polonnaruwa').dayPlans?.[0]} />}
            </div>
          </article>
          <article className="trip-card">
            <h2>Day 6 Gallery | Polonnaruwa Heritage Sites and Wildlife Experience</h2>
            <div className="galle-gallery-grid">
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/polonnaruwa/day-5-gallery/Sacred%20Polonnaruwa%20Vatadage,%20beautifully%20preserved%20medieval%20monument.webp"
                  alt="Polonnaruwa Vatadage sacred circular structure"
                />
                <figcaption>Sacred Polonnaruwa Vatadage, beautifully preserved medieval monument</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/polonnaruwa/day-5-gallery/Iconic%20rock-carved%20Buddha%20statues%20at%20Gal%20Vihara.webp"
                  alt="Gal Vihara rock-carved Buddha statues"
                />
                <figcaption>Iconic rock-carved Buddha statues at Gal Vihara</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/polonnaruwa/day-5-gallery/Ancient%20city%20ruins%20revealing%20medieval%20Sri%20Lankan%20heritage.webp"
                  alt="Ancient Polonnaruwa ruins and cultural heritage"
                />
                <figcaption>Ancient city ruins revealing medieval Sri Lankan heritage</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/polonnaruwa/day-5-gallery/Parakrama%20Samudra,%20vast%20ancient%20reservoir%20and%20engineering%20marvel.webp"
                  alt="Parakrama Samudra expansive ancient reservoir"
                />
                <figcaption>Parakrama Samudra, vast ancient reservoir and engineering marvel</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/polonnaruwa/day-5-gallery/Elephant%20herds%20and%20wildlife%20at%20Minneriya%20National%20Park.webp"
                  alt="Wild elephants in natural habitat"
                />
                <figcaption>Elephant herds and wildlife at Minneriya National Park</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/polonnaruwa/day-5-gallery/Evening%20safari%20moments%20and%20sunset%20wilderness%20views.webp"
                  alt="Evening wildlife safari at Minneriya or Kaudulla"
                />
                <figcaption>Evening safari moments and sunset wilderness views</figcaption>
              </figure>
            </div>
          </article>
          <article className="trip-card">
            <h2>Stay &amp; Meals</h2>
            <div id="polonnaruwaStayPlan" className="trip-plan">
              {shown('polonnaruwa') && (
                <ul>
                  <Items items={shown('polonnaruwa').stayPlan} />
                </ul>
              )}
            </div>
            <div id="polonnaruwaMealPlan" className="trip-plan trip-plan-spaced">
              {shown('polonnaruwa') && (
                <ul>
                  <Items items={shown('polonnaruwa').mealPlan} />
                </ul>
              )}
            </div>
          </article>
          <div className="trip-actions">
            <a href="tours.html" className="btn-primary">
              Back To Tours
            </a>
          </div>
        </section>
        <section
          className={toggleHidden('container trip-details-grid hidden', hide('arugamBay'))}
          id="arugamBayTourDetails"
        >
          <article className="trip-card">
            <h2>Tour Overview</h2>
            <p id="arugamBayTourOverview">{overviewText(shown('arugamBay'))}</p>
            <ul id="arugamBayQuickFacts" className="trip-highlights-list">
              {shown('arugamBay') && <Items items={shown('arugamBay').quickFacts} />}
            </ul>
          </article>
          <article className="trip-card">
            <h2>Day Plan</h2>
            <div className="trip-plan" id="arugamBayDayPlan">
              {shown('arugamBay') && <Plan plan={shown('arugamBay').dayPlans?.[0]} />}
            </div>
          </article>
          <article className="trip-card">
            <h2>Day 4 Gallery | Arugam Bay Surf and Lagoon</h2>
            <div className="galle-gallery-grid">
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/arugam-bay/day-4-gallery/Morning%20surf%20sessions%20on%20Arugam%20Bay%27s%20famous%20waves.webp"
                  alt="Morning surf lineup at Arugam Bay"
                />
                <figcaption>Morning surf sessions on Arugam Bay's famous waves</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/arugam-bay/day-4-gallery/Comfortable%20beachside%20cabana%20stay%20with%20tropical%20views.webp"
                  alt="Beachside cabana stay in Arugam Bay"
                />
                <figcaption>Comfortable beachside cabana stay with tropical views</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/arugam-bay/day-4-gallery/Fun%20surf%20moments%20for%20both%20beginners%20and%20experienced%20riders.webp"
                  alt="Surfers enjoying Arugam Bay breaks"
                />
                <figcaption>Fun surf moments for both beginners and experienced riders</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/arugam-bay/day-4-gallery/Peaceful%20lagoon%20waters%20with%20birdlife%20and%20natural%20scenery.webp"
                  alt="Arugam Bay lagoon and birds"
                />
                <figcaption>Peaceful lagoon waters with birdlife and natural scenery</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/arugam-bay/day-4-gallery/Relaxed%20coastal%20atmosphere%20that%20makes%20Arugam%20Bay%20special.webp"
                  alt="Relaxed coastal atmosphere in Arugam Bay"
                />
                <figcaption>Relaxed coastal atmosphere that makes Arugam Bay special</figcaption>
              </figure>
              <figure className="galle-gallery-item">
                <img
                  src="assets/images/arugam-bay/day-4-gallery/Calm%20sunset%20mood%20after%20an%20active%20day%20of%20surf%20and%20lagoon%20time.webp"
                  alt="Sunset mood around Arugam Bay shoreline"
                />
                <figcaption>Calm sunset mood after an active day of surf and lagoon time</figcaption>
              </figure>
            </div>
          </article>
          <article className="trip-card">
            <h2>Cabana &amp; Meals</h2>
            <div id="arugamBayStayPlan" className="trip-plan">
              {shown('arugamBay') && (
                <ul>
                  <Items items={shown('arugamBay').stayPlan} />
                </ul>
              )}
            </div>
            <div id="arugamBayMealPlan" className="trip-plan trip-plan-spaced">
              {shown('arugamBay') && (
                <ul>
                  <Items items={shown('arugamBay').mealPlan} />
                </ul>
              )}
            </div>
          </article>
          <div className="trip-actions">
            <a href="tours.html" className="btn-primary">
              Back To Tours
            </a>
          </div>
        </section>
        <div className={toggleHidden('container', hide('generic'))} id="genericTripDetails">
          <section className="trip-details-hero">
            <p className="trip-day-label" id="tripDayLabel">
              {day ? (day === '01' ? 'GALLE TOUR' : `DAY ${day}`) : 'DAY 01'}
            </p>
            <h1 id="tripTitle">{detail ? detail.title : 'Trip Details'}</h1>
            <p id="tripSummary">
              {detail
                ? detail.description
                : 'Temporary trip summary. You can replace this with your real itinerary details later.'}
            </p>
          </section>
          <section className="trip-details-grid">
            <article className="trip-card">
              <h2>Tour Overview</h2>
              <p id="tripOverview">{overviewText(generic)}</p>
              <ul id="tripQuickFacts" className="trip-highlights-list">
                {generic && <Items items={generic.quickFacts} />}
              </ul>
            </article>
            <article className="trip-card">
              <h2>Daily Plan</h2>
              <div id="tripDayPlans">
                {generic &&
                  (generic.dayPlans || []).map((plan, i) => (
                    <div className="trip-plan" key={i}>
                      <Plan plan={plan} />
                    </div>
                  ))}
              </div>
            </article>
            <article
              className={toggleHidden('trip-card hidden', galleryItems ? galleryItems.length === 0 : null)}
              id="tripGallerySection"
            >
              <h2 id="tripGalleryTitle">{galleryItems?.length ? generic.galleryTitle || 'Gallery' : 'Gallery'}</h2>
              <div id="tripGalleryGrid" className="galle-gallery-grid">
                {galleryItems?.map((item, i) => (
                  <figure className="galle-gallery-item" key={i}>
                    <img src={item.src} alt={item.alt} />
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
            <article className="trip-card">
              <h2>Accommodation &amp; Meals</h2>
              <div id="tripStayPlan" className="trip-plan">
                {generic && (
                  <ul>
                    <Items items={generic.stayPlan} />
                  </ul>
                )}
              </div>
              <div id="tripMealPlan" className="trip-plan trip-plan-spaced">
                {generic && (
                  <ul>
                    <Items items={generic.mealPlan} />
                  </ul>
                )}
              </div>
            </article>
            <article className="trip-card">
              <h2>Highlights</h2>
              <ul id="tripHighlights" className="trip-highlights-list">
                {detail ? <Items items={detail.highlights} /> : <li>Temporary highlight item</li>}
              </ul>
            </article>
          </section>
          <div className="trip-actions">
            <a href="tours.html" className="btn-primary">
              Back To Tours
            </a>
          </div>
        </div>
      </main>
      <WhatsAppButton number="393314886545" />
      {/* Footer */}
      <Footer id="contact" />
    </>
  );
}
