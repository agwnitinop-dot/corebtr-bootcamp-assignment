import { useEffect, useRef, useState } from 'react';

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="2" width="14" height="20" rx="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="18" r="1" fill="currentColor" />
      <line x1="9" y1="6" x2="15" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 18l-6-6 6-6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 18l6-6-6-6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.18 23.76c.3.17.64.22.99.14l12.45-7.19-2.78-2.79-10.66 9.84zM.79 1.07C.3 1.6 0 2.37 0 3.37v17.26c0 1 .3 1.77.8 2.3l.12.11 9.68-9.68v-.23L.91.96.79 1.07zm19.53 10.16L17.6 9.5l-2.79 2.79 2.93 2.93 1.58-.91c.9-.52.9-1.57 0-2.09v.01zM3.18.25l12.45 7.19-2.78 2.78L2.19.38c.3-.17.68-.18.99-.13z" />
    </svg>
  );
}

function AppDownloadWidget() {
  const [open, setOpen] = useState(false);
  const [platform, setPlatform] = useState('');
  const wrapperRef = useRef(null);

  useEffect(() => {
    document.title = 'CoreBTR Bootcamp - CoreBTR';
    const { userAgent } = navigator;
    if (/android/i.test(userAgent)) setPlatform('android');
    if (/iPhone|iPad|iPod/i.test(userAgent)) setPlatform('ios');
  }, []);

  useEffect(() => {
    function onMouseDown(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    if (open) document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [open]);

  return (
    <div className="adt-wrapper" ref={wrapperRef}>
      {!open ? (
        <button className="adt-trigger" onClick={() => setOpen(true)} aria-label="Open app download" type="button">
          <span className="adt-trigger__label">Get The App</span>
          <span className="adt-trigger__bottom-row">
            <span className="adt-trigger__icon">
              <PhoneIcon />
            </span>
            <span className="adt-trigger__arrow">
              <ArrowLeft />
            </span>
          </span>
        </button>
      ) : (
        <button
          className="adt-trigger adt-trigger--slim"
          onClick={() => setOpen(false)}
          aria-label="Close app download"
          type="button"
        >
          <span className="adt-trigger__arrow">
            <ArrowRight />
          </span>
        </button>
      )}
      <div className={`adt-panel ${open ? 'adt-panel--open' : ''}`}>
        <div className="adt-panel__inner">
          <p className="adt-panel__headline">Scan to get the</p>
          <p className="adt-panel__subheadline">CoreBTR App</p>
          <div className="adt-panel__qr">
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&margin=8&data=https%3A%2F%2Fcorebtr.com%2Fapp"
              alt="CoreBTR app QR code"
            />
          </div>
          <p className="adt-panel__hint">Point your camera at the QR code</p>
          <div className="adt-panel__divider">
            <span className="adt-panel__divider-line" />
            <span className="adt-panel__divider-text">OR</span>
            <span className="adt-panel__divider-line" />
          </div>
          <div className="adt-panel__stores">
            <a
              href="https://apps.apple.com/in/app/corebtr/id6760164235"
              target="_blank"
              rel="noreferrer"
              className={`adt-panel__store-btn ${platform === 'ios' ? 'active' : ''}`}
            >
              <AppleIcon />
              App Store
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.corebtr"
              target="_blank"
              rel="noreferrer"
              className={`adt-panel__store-btn ${platform === 'android' ? 'active' : ''}`}
            >
              <PlayIcon />
              Google Play
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppDownloadWidget;
