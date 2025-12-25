import React from 'react';
import { LanguageProvider } from '@/components/ui/LanguageContext';
import { RoleProvider } from '@/components/ui/RoleContext';

export default function Layout({ children, currentPageName }) {
  // Pages that should NOT have any wrapper (full control)
  const fullScreenPages = [
    'Splash',
    'Onboarding', 
    'RoleSelect',
    'PhoneLogin',
    'KYC',
    'VerificationStatus',
    'Permissions',
    'RenterMap',
    'BikeDetail',
    'RequestBooking',
    'BookingSubmitted',
    'Checkout',
    'PickupNavigation',
    'PickupChecklist',
    'RideInProgress',
    'ReturnBike',
    'Receipt',
    'RateBike',
    'Chat',
    'CreateListing',
    'RequestDetail',
    'TrustScore',
    'Emergency',
    'Support'
  ];

  const isFullScreen = fullScreenPages.includes(currentPageName);

  return (
    <LanguageProvider>
      <RoleProvider>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');
          
          :root {
            --color-primary: #ED6140;
            --color-secondary: #297B87;
            --color-ink: #1F2937;
          }
          
          * {
            font-family: 'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          }
          
          .font-nunito {
            font-family: 'Nunito', sans-serif;
          }
          
          /* Hide scrollbar but allow scrolling */
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          
          /* Safe area padding */
          .pb-safe {
            padding-bottom: env(safe-area-inset-bottom, 8px);
          }
          
          /* Leaflet map styles */
          .leaflet-container {
            width: 100%;
            height: 100%;
          }

          .leaflet-control-container {
            display: none;
          }

          /* Custom marker styles for leaflet */
          .custom-bike-marker {
            background: none !important;
            border: none !important;
          }

          .bike-marker-pin {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: #ED6140;
            border: 2px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
          }

          .bike-marker-pin::before {
            content: '';
            width: 14px;
            height: 14px;
            background: white;
            border-radius: 50%;
            position: absolute;
          }
          
          /* Smooth transitions */
          * {
            -webkit-tap-highlight-color: transparent;
          }
          
          /* Button active states */
          button:active {
            transform: scale(0.98);
          }
          
          /* Input focus styles */
          input:focus, textarea:focus, select:focus {
            outline: none;
          }
          
          /* Mobile responsive */
          html {
            font-size: 16px;
          }
          
          @media (max-width: 360px) {
            html {
              font-size: 14px;
            }
          }
        `}</style>
        
        <div className={`min-h-screen bg-white ${isFullScreen ? '' : ''}`}>
          {children}
        </div>
      </RoleProvider>
    </LanguageProvider>
  );
}