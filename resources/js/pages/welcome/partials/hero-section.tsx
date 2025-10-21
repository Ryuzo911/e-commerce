import { useMemo } from 'react';
import SectionContainer from '../layouts/section-container';

const HeroSection = () => {
 const seed = useMemo(() => {
    try {
      const w = (window as any);
      const userEmail = w?.Laravel?.user?.email ?? w?.APP_USER_EMAIL; // contoh jika disediakan
      return encodeURIComponent(userEmail || localStorage.getItem('avatarSeed') || window.location.hostname || 'visitor');
    } catch {
      return 'visitor';
    }
  }, []);

  const src = `https://robohash.org/${seed}.png?size=320x320&set=set2`;

  return (
    <SectionContainer>
      <div className="mx-auto w-full py-8">
        <div
  className="relative mx-auto h-64 w-full overflow-hidden rounded-lg hero-gradient shadow-sm"
  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
  aria-hidden={false}
>
  <img
    src={src}
    alt="Avatar"
    style={{
      width: 160,
      height: 160,
      borderRadius: '50%',
      objectFit: 'cover',
      boxShadow: '0 12px 40px rgba(2,6,23,0.25)',
    }}
    onError={(e) => {
      (e.currentTarget as HTMLImageElement).src = 'https://via.placeholder.com/160?text=Avatar';
    }}
  />
</div>
      </div>
    </SectionContainer>
  );
};

export default HeroSection;
