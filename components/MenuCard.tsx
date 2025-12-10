import React from 'react';

interface MenuCardProps {
  title: string;
  icon: React.ReactNode;
  onClick: () => void;
  colorClass?: string;
}

const MenuCard: React.FC<MenuCardProps> = ({ title, icon, onClick, colorClass = "bg-white" }) => {
  return (
    <div 
      onClick={onClick}
      className={`
        cursor-pointer relative group
        ${colorClass} 
        p-4 rounded-2xl 
        shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)] 
        hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)]
        border-b-4 border-r-4 border-black/10
        transition-all duration-300 hover:-translate-y-1
        flex flex-col items-center justify-center gap-3 h-40 w-full
      `}
    >
      {/* Tape effect at top */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/40 shadow-sm rotate-2 z-10 backdrop-blur-sm"></div>
      
      {/* Add button styling circle */}
      <div className="absolute top-2 right-2 w-6 h-6 bg-pink-400 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-inner">
        +
      </div>

      <div className="text-coffee transform group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="font-sans font-bold text-coffee text-center leading-tight text-lg">{title}</h3>
    </div>
  );
};

export default MenuCard;
