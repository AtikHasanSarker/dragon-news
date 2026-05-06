import Link from 'next/link';
import React from 'react';

const LeftSideBar = ({ categories, activeId }) => {
    return (
        <div className="col-span-3">
          <h2 className="font-bold">All Categories</h2>
          <ul className="mt-6 text-center font-semibold">
            {categories.map((category) => (
              <li key={category.category_id}>
                <Link 
                  href={`/category/${category.category_id}`} 
                  className={`block py-2 ${activeId === category.category_id && 'bg-purple-500 text-white' }`}
                >
                  {category.category_name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
    );
};

export default LeftSideBar;