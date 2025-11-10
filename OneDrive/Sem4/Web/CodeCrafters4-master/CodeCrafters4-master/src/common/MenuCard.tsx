import React from "react";

interface MenuCardProps {
  image: string;
  title: string;
  description: string;
  price: string;
}

const MenuCard: React.FC<MenuCardProps> = ({ image, title, description, price }) => {
  return (
    <div className="bg-[#1E1E1E] text-light rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex-grow">
          <h3 className="text-xl font-syne font-semibold mb-2 text-white">{title}</h3>
          <p className="text-light-secondary font-epilogue font-light text-sm mb-4">{description}</p>
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
          <span className="text-lg font-syne font-bold text-green-500">{price}</span>
          <button className="bg-green-600 text-white font-epilogue font-light py-2 px-4 rounded-full text-sm hover:bg-green-700 transition">
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
