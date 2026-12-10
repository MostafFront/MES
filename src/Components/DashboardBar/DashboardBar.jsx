import React from 'react';

export default function DashboardBar({ activeButton, onButtonClick }) {
  return (
    <div className='py-2 pl-16 pr-3 sm:pr-6 md:pl-6 w-[100%] bg-[#FFFFFF]  '>
      <div className='container max-w-full flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3'>
        <div className='flex justify-start items-center gap-3 sm:gap-5 min-h-[44px] lg:min-h-0'>
          <div className='relative flex-1 sm:flex-none'>
            <div className='text-[#2D62ED] absolute inset-y-0 start-0 flex items-center ps-3.5 pr-5 pointer-events-none'>
              <i className='fa-solid fa-building'></i>
            </div>
            <select
              id='countries'
              className='bg-[#2D62ED4D] text-[#2D62ED] text-base sm:text-sm font-medium rounded-lg focus:ring-4 focus:ring-[#2D62ED]/30 focus:outline-none block w-full sm:w-56 py-2.5 pl-10 pr-6 border border-[#2D62ED] cursor-pointer'
            >
              <option selected>Factory Name</option>
              <option value='US'>Name</option>
              <option value='CA'>Name</option>
              <option value='FR'>Name</option>
              <option value='DE'>Name</option>
            </select>
          </div>
          <i className='fa-solid fa-sliders bg-[#2D62ED4D] text-[#2D62ED] p-2.5 rounded-lg shrink-0'></i>
          <i className='fa-solid fa-rocket text-[#B2BEC3] shrink-0'></i>
        </div>
        <div className='flex justify-between lg:justify-center items-center gap-1 sm:gap-2 overflow-x-auto rounded-xl bg-[#F4F7FE] p-1'>
          {['today', 'yesterday', 'lastWeek'].map((btn) => (
            <button
              key={btn}
              onClick={() => onButtonClick(btn)} // Use the handler from props
              className={`flex-1 lg:flex-none whitespace-nowrap px-3 sm:px-5 py-2 rounded-lg font-medium text-sm capitalize transition ${
                activeButton === btn
                  ? 'bg-[#2D62ED4D] text-[#2D62ED] shadow-sm'
                  : 'text-[#B2BEC3] hover:text-[#2D62ED]'
              }`}
            >
              {btn}
            </button>
          ))}
          <i className='fa-solid fa-calendar-day text-[#B2BEC3] px-2 shrink-0'></i>
        </div>
      </div>
    </div>
  );
}