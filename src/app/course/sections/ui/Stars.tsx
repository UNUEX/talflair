///ui/Stars.tsx
import React from "react";
import { FaStar, FaRegStar } from "react-icons/fa";

const Stars = ({ rating }: { rating: number }) => (
  <div className="flex items-center">
    {Array(5)
      .fill(0)
      .map((_, i) => 
        i < Math.floor(rating) 
          ? <FaStar key={i} className="text-yellow-400" /> 
          : <FaRegStar key={i} className="text-yellow-400" />
      )}
  </div>
);

export default Stars;