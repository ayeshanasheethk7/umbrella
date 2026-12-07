import React from 'react';

export default function PatientLoading() {
  return (
    <div
      role="status"
      aria-label="Loading Patient Portal"
      className="min-h-screen bg-transparent p-6 max-w-7xl mx-auto animate-pulse"
    >
      <span className="sr-only">Loading patient health records and emergency identity...</span>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-[20px] ios-glass-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="h-6 w-48 bg-black/10 rounded-md" />
                <div className="h-4 w-32 bg-black/5 rounded-md" />
              </div>
              <div className="h-14 w-24 bg-black/10 rounded-2xl" />
            </div>
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-black/5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-14 bg-black/5 rounded-xl" />
              ))}
            </div>
          </div>

          <div className="rounded-[20px] ios-glass-card p-6 space-y-4">
            <div className="h-6 w-48 bg-black/10 rounded-md" />
            <div className="h-24 w-full bg-black/5 rounded-xl" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="h-16 bg-black/5 rounded-xl" />
              <div className="h-16 bg-black/5 rounded-xl" />
            </div>
          </div>

          <div className="rounded-[20px] ios-glass-card p-6 space-y-4">
            <div className="h-6 w-48 bg-black/10 rounded-md" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-11 bg-black/5 rounded-xl" />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-[20px] ios-glass-card p-6 flex flex-col items-center space-y-4">
            <div className="h-5 w-36 bg-black/10 rounded-md self-start" />
            <div className="h-52 w-52 bg-black/10 rounded-2xl" />
            <div className="h-10 w-full bg-black/5 rounded-xl" />
          </div>

          <div className="rounded-[20px] ios-glass-card p-6 space-y-3">
            <div className="h-5 w-36 bg-black/10 rounded-md" />
            <div className="h-20 w-full bg-black/5 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
