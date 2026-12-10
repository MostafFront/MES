import { Link, NavLink } from 'react-router-dom'

import React from 'react'
import { useState } from 'react';

export default function ResourcesBar() {
  
  return (
    <div className='pb-2 pl-16 pr-2 sm:pr-4 md:px-[5%] w-[100%] bg-[#FFFFFF] shadow-md shadow-[#272D3B33] border-b border-[#272D3B33]'>
      <div className="container max-w-full flex justify-start md:justify-between items-center overflow-x-auto">
        <NavLink
          to="/ResourcesTimeLine"
          className={({ isActive }) =>
            `shrink-0 md:flex-1 whitespace-nowrap px-4 md:px-2 pt-2 pb-1 hover:bg-[#F4F7FE] transition text-[#272D3B] text-sm font-medium uppercase text-center ${
              isActive ? 'border-t-4 md:text-xl border-[#2D62ED] text-[#2D62ED] font-bold' : 'border-t-4 border-transparent'
            }`
          }
        >
          <p>Time Line</p>
        </NavLink>
        <NavLink
          to="/ResourcesSupply"
          className={({ isActive }) =>
            `shrink-0 md:flex-1 whitespace-nowrap px-4 md:px-2 pt-2 pb-1 hover:bg-[#F4F7FE] transition text-[#272D3B] text-sm font-medium uppercase text-center ${
              isActive ? 'border-t-4 md:text-xl border-[#2D62ED] text-[#2D62ED] font-bold' : 'border-t-4 border-transparent'
            }`
          }
        >
          <p>Supply</p>
        </NavLink>
        <NavLink
          to="/ResourcesWeight"
          className={({ isActive }) =>
            `shrink-0 md:flex-1 whitespace-nowrap px-4 md:px-2 pt-2 pb-1 hover:bg-[#F4F7FE] transition text-[#272D3B] text-sm font-medium uppercase text-center ${
              isActive ? 'border-t-4 md:text-xl border-[#2D62ED] text-[#2D62ED] font-bold' : 'border-t-4 border-transparent'
            }`
          }
        >
          <p>Weight</p>
        </NavLink>
        <NavLink
          to="/ResourcesConsumption"
          className={({ isActive }) =>
            `shrink-0 md:flex-1 whitespace-nowrap px-4 md:px-2 pt-2 pb-1 hover:bg-[#F4F7FE] transition text-[#272D3B] text-sm font-medium uppercase text-center ${
              isActive ? 'border-t-4 md:text-xl border-[#2D62ED] text-[#2D62ED] font-bold' : 'border-t-4 border-transparent'
            }`
          }
        >
          <p>Consumption</p>
        </NavLink>
        <NavLink
          to="/ResourcesProduct"
          className={({ isActive }) =>
            `shrink-0 md:flex-1 whitespace-nowrap px-4 md:px-2 pt-2 pb-1 hover:bg-[#F4F7FE] transition text-[#272D3B] text-sm font-medium uppercase text-center ${
              isActive ? 'border-t-4 md:text-xl border-[#2D62ED] text-[#2D62ED] font-bold' : 'border-t-4 border-transparent'
            }`
          }
        >
          <p>Product & Scrap</p>
        </NavLink>
      </div>
    </div>
  );
};