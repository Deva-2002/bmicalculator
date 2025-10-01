import React, { useEffect } from 'react';

interface AdBannerProps {
  position: 'top' | 'middle' | 'bottom' | 'sidebar';
  size?: 'small' | 'medium' | 'large';
}

const AdBanner: React.FC<AdBannerProps> = ({ position, size = 'medium' }) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'min-h-[100px]';
      case 'large':
        return 'min-h-[200px]';
      default:
        return 'min-h-[120px]';
    }
  };

  const getAdSlot = () => {
    switch (position) {
      case 'top':
        return '1234567890'; // Replace with your AdSense slot ID
      case 'middle':
        return '2345678901';
      case 'bottom':
        return '3456789012';
      case 'sidebar':
        return '4567890123';
      default:
        return '1234567890';
    }
  };

  useEffect(() => {
  try {
    // Tell TypeScript that adsbygoogle exists on window
    (window as any).adsbygoogle = (window as any).adsbygoogle || [];
    (window as any).adsbygoogle.push({});
  } catch (e) {
    console.error('Adsense error:', e);
  }
}, [position]);


  return (
    <div className={`ad-banner ${getSizeClasses()}`} id={`ad-${position}`}>
      <div className="text-sm font-medium opacity-60">
        AdSense Placement: {position}
      </div>
      <div className="text-xs opacity-40 mt-1">AdSense placement ready</div>

      {/* AdSense ad unit */}
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-4979929707592921" // Replace with your publisher ID
        data-ad-slot={getAdSlot()}
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
};

export default AdBanner;
