// Check the device before starting a game. Window width changes in split view
// and when a phone rotates, but the shorter screen dimension stays the same.
(() => {
  const ua = navigator.userAgent;
  const tablet = /iPad|Tablet|Kindle|Silk\//i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (tablet) return;

  // Android tablets can also report a mobile browser. Only phone UAs pair Android with Mobile.
  const phone = /iPhone|iPod|Windows Phone|Android.+Mobile|Mobile.+Firefox/i.test(ua) ||
    (!/Android/i.test(ua) && navigator.userAgentData?.mobile === true);
  const shortSide = Math.min(screen.width, screen.height);
  const smallTouchScreen = navigator.maxTouchPoints > 0 && shortSide > 0 && shortSide < 600;
  if (phone || smallTouchScreen) document.documentElement.classList.add('phone');
})();
