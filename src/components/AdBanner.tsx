import React from 'react';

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

  const getAdContent = () => {
    switch (position) {
      case 'top':
        return 'Header Ad Banner (728x90 Leaderboard)';
      case 'middle':
        return 'Content Ad Banner (300x250 Rectangle)';
      case 'bottom':
        return 'Footer Ad Banner (728x90 Leaderboard)';
      case 'sidebar':
        return 'Sidebar Ad (300x600 Half Page)';
      default:
        return 'Ad Banner Placeholder';
    }
  };

  return (
    <div className={`ad-banner ${getSizeClasses()}`} id={`ad-${position}`}>
      <div className="text-sm font-medium opacity-60">{getAdContent()}</div>
      <div className="text-xs opacity-40 mt-1">AdSense placement ready</div>
      
      {/* AdSense code will replace this content */}
      {/* Example AdSense integration:
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_PUBLISHER_ID"
        crossOrigin="anonymous"></script>
      <ins className="adsbygoogle"
        style={{display:'block'}}
        data-ad-client="ca-pub-YOUR_PUBLISHER_ID"
        data-ad-slot="YOUR_AD_SLOT"
        data-ad-format="auto"
        data-full-width-responsive="true"></ins>
      <script>
        (adsbygoogle = window.adsbygoogle || []).push({});
      </script>
      */}
    </div>
  );
};

export default AdBanner;