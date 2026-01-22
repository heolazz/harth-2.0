import React from 'react';

const VerticalSidebar: React.FC = () => {
  return (
    <div className="hidden lg:flex fixed left-0 top-0 bottom-0 w-24 flex-col justify-between items-center py-12 z-20 pointer-events-none mix-blend-difference text-white">
      
      <div className="mt-32 flex flex-col items-center">
        {/* REBRANDING HERE */}
        <div className="vertical-text text-xs tracking-widest uppercase opacity-80 font-medium">
          Web Developer
        </div>
        <div className="h-24 w-[1px] bg-gray-400 my-4 mx-auto"></div>
      </div>
      
      <div className="mb-8">
        <div className="vertical-text text-xs font-bold opacity-80">
          2026
        </div>
      </div>
    </div>
  );
};

export default VerticalSidebar;