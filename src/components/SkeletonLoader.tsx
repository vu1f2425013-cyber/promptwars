import React from 'react';

export default function SkeletonLoader() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse space-y-8">
      {/* Header section skeleton */}
      <div className="h-10 bg-gov-border rounded-xl w-1/3"></div>

      {/* Grid structure skeleton matching our dashboards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-white border border-gov-border rounded-2xl p-6 space-y-4">
          <div className="h-6 bg-gov-border rounded w-2/3"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gov-border rounded"></div>
            <div className="h-4 bg-[#E5E7EB] rounded w-5/6"></div>
          </div>
          <div className="h-8 bg-gov-border rounded w-1/2 mt-4"></div>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-gov-border rounded-2xl p-6 space-y-4">
          <div className="h-6 bg-gov-border rounded w-1/2"></div>
          <div className="space-y-2">
            <div className="h-4 bg-[#E5E7EB] rounded w-full"></div>
            <div className="h-4 bg-gov-border rounded w-4/5"></div>
          </div>
          <div className="h-8 bg-[#E5E7EB] rounded w-1/3 mt-4"></div>
        </div>

        {/* Card 3 */}
        <div className="bg-white border border-gov-border rounded-2xl p-6 space-y-4">
          <div className="h-6 bg-gov-border rounded w-3/4"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gov-border rounded"></div>
            <div className="h-4 bg-gov-border rounded w-2/3"></div>
          </div>
          <div className="h-8 bg-gov-border rounded w-1/2 mt-4"></div>
        </div>
      </div>

      {/* Heavy table/content section skeleton */}
      <div className="bg-white border border-gov-border rounded-2xl p-6 space-y-6">
        <div className="h-6 bg-gov-border rounded w-1/4"></div>
        <div className="space-y-3">
          <div className="h-12 bg-[#F3F4F6] rounded-xl"></div>
          <div className="h-12 bg-[#F3F4F6] rounded-xl"></div>
          <div className="h-12 bg-[#F3F4F6] rounded-xl"></div>
        </div>
      </div>
    </div>
  );
}
