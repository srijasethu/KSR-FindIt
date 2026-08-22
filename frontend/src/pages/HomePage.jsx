import React from 'react';

export default function HomePage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">KSR-FindIt Dashboard / Home</h1>
      <p className="text-gray-600 mb-6">Overview of recently reported lost & found items on campus.</p>
      <div className="p-4 border border-dashed border-gray-300 rounded-lg text-center text-gray-500">
        [Placeholder: Recent Listings & Activity Feed]
      </div>
    </div>
  );
}
