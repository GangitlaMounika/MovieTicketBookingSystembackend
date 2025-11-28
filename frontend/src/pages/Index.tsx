// Update this page (the content is just a fallback if you fail to update the page)

import Header from "@/components/Header";
import EventListing from "@/components/EventListing";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <EventListing />
      </main>
    </div>
  );
};

export default Index;
