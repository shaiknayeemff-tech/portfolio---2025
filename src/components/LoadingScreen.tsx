import { useEffect, useState } from "react";

export function LoadingScreen({ onLoadComplete }: { onLoadComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    // Start zoom animation after 1.5 seconds
    const zoomTimer = setTimeout(() => {
      setScale(50); // Scale up dramatically
      setTimeout(() => {
        setIsVisible(false);
        setTimeout(onLoadComplete, 300);
      }, 600);
    }, 1500);

    return () => clearTimeout(zoomTimer);
  }, [onLoadComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-spotify-black flex items-center justify-center transition-all duration-700 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div 
        className="relative transition-transform duration-700 ease-in-out"
        style={{ transform: `scale(${scale})` }}
      >
        {/* Spotify-style logo animation */}
        <div className={scale === 1 ? "animate-pulse" : ""}>
          <svg
            width="120"
            height="120"
            viewBox="0 0 168 168"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="84" cy="84" r="84" fill="#1DB954" />
            <path
              d="M84 20C48.654 20 20 48.654 20 84s28.654 64 64 64 64-28.654 64-64S119.346 20 84 20zm29.408 92.336c-1.16 1.904-3.632 2.504-5.536 1.344-15.168-9.28-34.272-11.376-56.768-6.224-2.16.496-4.32-.832-4.816-2.992-.496-2.16.832-4.32 2.992-4.816 24.544-5.632 45.472-3.2 62.48 7.2 1.904 1.152 2.512 3.632 1.344 5.536zm7.904-17.568c-1.456 2.384-4.544 3.136-6.928 1.68-17.376-10.672-43.808-13.76-64.288-7.52-2.88.88-5.92-.72-6.8-3.6-.88-2.88.72-5.92 3.6-6.8 23.456-7.136 52.32-3.68 72.736 8.56 2.384 1.456 3.136 4.544 1.68 6.928zm.672-18.304c-20.832-12.368-55.2-13.504-75.088-7.472-3.456 1.056-7.104-1.008-8.16-4.464-1.056-3.456 1.008-7.104 4.464-8.16 22.848-6.944 60.512-5.6 84.288 8.64 3.168 1.872 4.208 5.936 2.336 9.104-1.872 3.168-5.936 4.208-9.104 2.336z"
              fill="white"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
