'use client';

import UpcomingEventsSection from '@/components/forest/UpcomingEventsSection';
import Navbar from '@/components/forest/Navbar';
import ContactSection from '@/components/forest/ContactSection';

export default function EventsPage() {
  return (
    <main className="min-h-screen w-full bg-[#f2f2eb]">
      <Navbar />
      <div className="pt-24">
        <UpcomingEventsSection />
        <ContactSection />
      </div>
    </main>
  );
}
