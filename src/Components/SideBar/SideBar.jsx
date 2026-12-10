import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function SideBar() {
  const location = useLocation();
  const [activeButton, setActiveButton] = useState('');
  const [open, setOpen] = useState(false);

  const icons = [
    { icon: 'fa-table-cells', page: '/Dashboard', iconName: 'Dashboard' },
    { icon: 'fa-warehouse', page: '/ResourcesTimeLine', iconName: 'Resources' },
    { icon: 'fa-tractor', page: '/ManufacturingFlow', iconName: 'Manufacturing' },
    { icon: 'fa-wrench', page: '/MachinesInformation', iconName: 'Machines' },
    { icon: 'fa-code-compare', page: '/Planning', iconName: 'Planning' },
    { icon: 'fa-triangle-exclamation', page: '-', iconName: 'Issues' },
  ];

  const lastIcons = [
    { icon: 'fa-gear', page: 'g', iconName: 'Settings' },
    { icon: 'fa-arrow-right-from-bracket', page: '/', iconName: 'Logout' },
  ];

  useEffect(() => {
    // Set the active button based on the current URL
    const activePage = icons.find(icon => icon.page === location.pathname)?.page || '';
    setActiveButton(activePage);
  }, [location.pathname]);

  const handleButtonClick = (page) => {
    setActiveButton(page);
    setOpen(false);
  };
  const handleLastButtonClick = (page) => {
    setActiveButton(page);
    setOpen(false);
  };

  return (
    <>
      {/* Phones: menu button and dropdown */}
      <div className='fixed left-3 top-3 z-50 md:hidden'>
        <button
          type='button'
          onClick={() => setOpen(!open)}
          aria-label='Main menu'
          aria-expanded={open}
          className='flex h-11 w-11 items-center justify-center rounded-md bg-[#2D62ED] text-[#FFFFFF] shadow-md'
        >
          <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'} text-lg`}></i>
        </button>
        {open && (
          <nav className='absolute left-0 top-full mt-2 max-h-[75vh] w-56 overflow-y-auto rounded-xl bg-[#FFFFFF] py-1 shadow-xl border border-[#E0E7F1]'>
            {[...icons, ...lastIcons].map((icon) => (
              <Link
                to={icon.page}
                key={icon.iconName}
                onClick={() => handleButtonClick(icon.page)}
                className={`flex items-center gap-3 px-4 py-3 text-[#2D62ED] ${activeButton === icon.page ? 'bg-[#2D62ED1A] font-semibold' : 'hover:bg-[#F4F7FE]'}`}
              >
                <i className={`fa-solid ${icon.icon} w-6 text-center text-lg`}></i>
                <span className='text-sm'>{icon.iconName}</span>
              </Link>
            ))}
          </nav>
        )}
      </div>

      {/* Tablets and up: vertical sidebar */}
      <div className='hidden md:block fixed top-0 left-0 h-full w-20 z-50'>
        <div className="container flex items-center justify-between py-4 flex-col w-auto h-full overflow-y-auto bg-[#2D62ED]">
          <div className="flex flex-col items-center gap-y-1 text-[#FFFFFF]">
            <i className="fa-solid fa-industry transition-all text-2xl"></i>
            <p className='capitalize font-normal text-base'>mes</p>
          </div>
          <div className="flex items-start flex-col gap-2 w-full">
            {icons.map((icon, index) => (
              <Link
                to={icon.page}
                key={index}
                onClick={() => handleButtonClick(icon.page)}
                title={icon.iconName}
                className={`transition-all text-xl hover:bg-[#00000029] text-[#F4F7FE] cursor-pointer rounded-r-2xl px-1 py-2 w-full ${
                  activeButton === icon.page ? 'bg-[#00000029]' : ''
                }`}
              >
                <div className='flex flex-col justify-center items-center gap-1 w-full'>
                  <i className={`fa-solid ${icon.icon}`}></i>
                  <p className={`font-medium text-[10px] leading-tight`}>{icon.iconName}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex items-start flex-col gap-2 w-full">
            {lastIcons.map((icon, index) => (
              <Link
                to={icon.page}
                key={index}
                onClick={() => handleLastButtonClick(icon.page)}
                title={icon.iconName}
                className={`transition-all text-xl hover:bg-[#00000029] text-[#F4F7FE] cursor-pointer rounded-r-2xl px-1 py-2 w-full`}
              >
                <div className='flex flex-col justify-center items-center gap-1 w-full'>
                  <i className={`fa-solid ${icon.icon}`}></i>
                  <p className={`font-medium text-[10px] leading-tight`}>{icon.iconName}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}