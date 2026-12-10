import DashboardBar from '../DashboardBar/DashboardBar';
import React from 'react'
import ResourcesBar from '../ResourcesBar/ResourcesBar';
import SideBar from '../SideBar/SideBar';
import { useState } from "react";
import { Link } from 'react-router-dom';
const routesData = {
  today: [
    {
      routeID: 'ROUTE001',
      jobOrderID: 'JOBORDER001',
      dateTime: '09:00 | 10-15-2024',
      active: false,
      materials: [
        {
          processID: 'PROCESS001',
          material: 'Aluminum',
          materialWeight: '150 kg',
          function: 'Casting',
          routeID: 'ROUTE001',
          jobOrderID: 'JOBORDER001',
          dateTime: '09:00 | 10-15-2024',
        },
        {
          processID: 'PROCESS002',
          material: 'Steel',
          materialWeight: '200 kg',
          function: 'Welding',
          routeID: 'ROUTE001',
          jobOrderID: 'JOBORDER001',
          dateTime: '09:00 | 10-15-2024',
        },
      ],
    },
    {
      routeID: 'ROUTE002',
      jobOrderID: 'JOBORDER002',
      dateTime: '11:30 | 10-15-2024',
      active: false,
      materials: [
        {
          processID: 'PROCESS003',
          material: 'Copper',
          materialWeight: '100 kg',
          function: 'Soldering',
          routeID: 'ROUTE002',
          jobOrderID: 'JOBORDER002',
          dateTime: '11:30 | 10-15-2024',
        },
      ],
    },
  ],
  yesterday: [
    {
      routeID: 'ROUTE003',
      jobOrderID: 'JOBORDER003',
      dateTime: '14:45 | 10-14-2024',
      active: false,
      materials: [
        {
          processID: 'PROCESS004',
          material: 'Plastic',
          materialWeight: '50 kg',
          function: 'Injection Molding',
          routeID: 'ROUTE003',
          jobOrderID: 'JOBORDER003',
          dateTime: '14:45 | 10-14-2024',
        },
      ],
    },
  ],
  lastWeek: [
    {
      routeID: 'ROUTE004',
      jobOrderID: 'JOBORDER004',
      dateTime: '09:30 | 10-08-2024',
      active: false,
      materials: [
        {
          processID: 'PROCESS005',
          material: 'Wood',
          materialWeight: '300 kg',
          function: 'Cutting',
          routeID: 'ROUTE004',
          jobOrderID: 'JOBORDER004',
          dateTime: '09:30 | 10-08-2024',
        },
        {
          processID: 'PROCESS006',
          material: 'Concrete',
          materialWeight: '500 kg',
          function: 'Mixing',
          routeID: 'ROUTE004',
          jobOrderID: 'JOBORDER004',
          dateTime: '09:30 | 10-08-2024',
        },
      ],
    },
  ],
};
const buttonData = {
  today: {
    production: 6800,
    productionSupply: 5300,
    productionRange: 65,
  },
  yesterday: {
    production: 5900,
    productionSupply: 4700,
    productionRange: 80,
  },
  lastWeek: {
    production: 36000,
    productionSupply: 6100,
    productionRange: 88,
  },
};

const barDataHistory = {
  today: [
    { bgColor: '#CDD5E1', contentColor: '#2E4A79', height: '12vh', contentHeight: '10vh' },
    { bgColor: '#CDD5E1', contentColor: '#00D3BE', height: '8vh', contentHeight: '7vh' },
    { bgColor: '#CDD5E1', contentColor: '#994F90', height: '10vh', contentHeight: '5vh' },
    { bgColor: '#CDD5E1', contentColor: '#CA4E82', height: '8vh', contentHeight: '8vh' },
    { bgColor: '#CDD5E1', contentColor: '#EC5967', height: '4vh', contentHeight: '2vh' },
    { bgColor: '#CDD5E1', contentColor: '#FB7644', height: '12vh', contentHeight: '8vh' },
    { bgColor: '#CDD5E1', contentColor: '#FFA600', height: '12vh', contentHeight: '8vh' },
    { bgColor: '#CDD5E1', contentColor: '#26D395', height: '10vh', contentHeight: '6vh' },
    { bgColor: '#CDD5E1', contentColor: '#00D1DE', height: '12vh', contentHeight: '8vh' },
    { bgColor: '#CDD5E1', contentColor: '#A0C73A', height: '12vh', contentHeight: '8vh' },
    { bgColor: '#CDD5E1', contentColor: '#FF2366', height: '12vh', contentHeight: '8vh' },
    { bgColor: '#CDD5E1', contentColor: '#CDD5E1', height: '12vh', contentHeight: '8vh' },
  ],
  yesterday: [
    { bgColor: '#CDD5E1', contentColor: '#2E4A79', height: '12vh', contentHeight: '8vh' },
    { bgColor: '#CDD5E1', contentColor: '#00D3BE', height: '8vh', contentHeight: '6vh' },
    { bgColor: '#CDD5E1', contentColor: '#994F90', height: '10vh', contentHeight: '4vh' },
    { bgColor: '#CDD5E1', contentColor: '#CA4E82', height: '8vh', contentHeight: '5vh' },
    { bgColor: '#CDD5E1', contentColor: '#EC5967', height: '4vh', contentHeight: '3vh' },
    { bgColor: '#CDD5E1', contentColor: '#FB7644', height: '12vh', contentHeight: '9vh' },
    { bgColor: '#CDD5E1', contentColor: '#FFA600', height: '12vh', contentHeight: '10vh' },
    { bgColor: '#CDD5E1', contentColor: '#26D395', height: '10vh', contentHeight: '7vh' },
    { bgColor: '#CDD5E1', contentColor: '#00D1DE', height: '12vh', contentHeight: '10vh' },
    { bgColor: '#CDD5E1', contentColor: '#A0C73A', height: '12vh', contentHeight: '9vh' },
    { bgColor: '#CDD5E1', contentColor: '#FF2366', height: '12vh', contentHeight: '7vh' },
    { bgColor: '#CDD5E1', contentColor: '#CDD5E1', height: '12vh', contentHeight: '8vh' },
  ],
  lastWeek: [
    { bgColor: '#CDD5E1', contentColor: '#2E4A79', height: '12vh', contentHeight: '7vh' },
    { bgColor: '#CDD5E1', contentColor: '#00D3BE', height: '8vh', contentHeight: '5vh' },
    { bgColor: '#CDD5E1', contentColor: '#994F90', height: '10vh', contentHeight: '6vh' },
    { bgColor: '#CDD5E1', contentColor: '#CA4E82', height: '8vh', contentHeight: '7vh' },
    { bgColor: '#CDD5E1', contentColor: '#EC5967', height: '4vh', contentHeight: '4vh' },
    { bgColor: '#CDD5E1', contentColor: '#FB7644', height: '12vh', contentHeight: '11vh' },
    { bgColor: '#CDD5E1', contentColor: '#FFA600', height: '12vh', contentHeight: '9vh' },
    { bgColor: '#CDD5E1', contentColor: '#26D395', height: '10vh', contentHeight: '5vh' },
    { bgColor: '#CDD5E1', contentColor: '#00D1DE', height: '12vh', contentHeight: '6vh' },
    { bgColor: '#CDD5E1', contentColor: '#A0C73A', height: '12vh', contentHeight: '8vh' },
    { bgColor: '#CDD5E1', contentColor: '#FF2366', height: '12vh', contentHeight: '8vh' },
    { bgColor: '#CDD5E1', contentColor: '#CDD5E1', height: '12vh', contentHeight: '9vh' },
  ],
};
const alertsData = {
  today: [
    {
      id: '40127737',
      icon: 'fa-warehouse',
      type: 'Warehouse',
      description: 'Stock inventory checked',
    },
    {
      id: '40127738',
      icon: 'fa-rocket',
      type: 'Machine',
      description: 'Machine operating at optimal levels',
    },
  ],
  yesterday: [
    {
      id: '40127739',
      icon: 'fa-warehouse',
      type: 'Warehouse',
      description: 'Order shipment dispatched',
    },
    {
      id: '40127740',
      icon: 'fa-rocket',
      type: 'Machine',
      description: 'Machine fault detected',
    },
  ],
  lastWeek: [
    {
      id: '40127741',
      icon: 'fa-warehouse',
      type: 'Warehouse',
      description: 'New storage location added',
    },
    {
      id: '40127742',
      icon: 'fa-rocket',
      type: 'Machine',
      description: 'Machine usage report generated',
    },
  ],
};

export default function ResourcesProduct() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('process');
  const [activeButton, setActiveButton] = useState('today');
  const [searchScale, setSearchScale] = useState('');
  const [searchAlerts, setSearchAlerts] = useState('');
  const [data, setData] = useState({ ...buttonData.today });


  const handleToggleTables = (section) => {
    setActiveSection(section);
  };
  const handleButtonClick = (button) => {
    if (buttonData.hasOwnProperty(button)) {
      setActiveButton(button);
      setData(buttonData[button]);
    } else {
      console.error(`Button "${button}" not found in buttonData.`);
    }
  };
  const filteredData = routesData[activeButton].filter(item =>
    item.routeID.toLowerCase().includes(searchScale.toLowerCase())
  );
  const filteredAlerts = alertsData[activeButton].filter((alert) =>
    `${alert.id} ${alert.type} ${alert.description}`.toLowerCase().includes(searchAlerts.toLowerCase())
  );

  return (
    <>

      <SideBar />
      <div className='absolute inset-y-0 right-0 left-0 md:left-20 overflow-y-auto bg-[#F4F7FE] flex flex-col'>

        <ResourcesBar />
        <DashboardBar activeButton={activeButton} onButtonClick={handleButtonClick} />

        <div className='p-3 sm:p-4 mx-auto w-full max-w-[1600px] flex justify-start items-start  rounded-md'>
          <div className='flex items-center justify-start flex-col sm:pl-[2%] gap-5 sm:gap-7 w-full'>
            <div className='flex flex-col xl:flex-row items-stretch xl:items-start justify-between h-auto gap-5 w-full'>
              <div className='flex flex-col items-center justify-start h-full gap-y-5 sm:gap-y-10 w-full xl:w-[75%] min-w-0'>
                <div className='w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 min-h-[5%]'>
                  <p className='font-semibold text-sm sm:text-base text-[#003F5C] capitalize'>Resources \ Materials \ Product & Scrap </p>
                  <div className='flex justify-center items-start gap-2 self-end sm:self-auto'>
                    <div className='flex justify-center items-center bg-[#FFFFFF] shadow-sm shadow-[#0000001c] rounded-lg'>
                    </div>
                    <Link to={'/AddCataloge'} className='text-[#FFFFFF] bg-[#2D62ED] hover:bg-[#2552c9] transition shadow-md font-medium uppercase text-xs px-5 py-2.5 rounded-xl whitespace-nowrap'>
                      <i class="fa-solid fa-plus pr-4 "></i>
                      add new
                    </Link>
                  </div>
                </div>
                <div className='flex items-center justify-between w-full gap-3 h-auto '>
                  <div className='flex flex-col lg:flex-row justify-between items-stretch gap-3 sm:gap-5 h-full w-full'>
                    <div className='flex flex-col p-3 sm:p-4 bg-[#FFFFFF] rounded-2xl border-t-4 border-[#2D62ED] gap-y-1 shadow-md shadow-[#0000001A] w-full lg:w-[30%]'>
                      <div className='flex items-center justify-start gap-2 border-b-2 border-[#E0E7F1] pb-2'>
                        <i class="fa-solid fa-leaf text-[#2D62ED] text-ms"></i>
                        <p className='text-[#000000] font-semibold text-xs capitalize'>Total Material Consumption</p>
                      </div>
                      <div className='flex flex-col items-start bg-[#FFFFFF] my-1 h-auto p-2 w-full gap-y-6 sm:gap-y-10'>
                        <div className='flex flex-wrap justify-start items-start text-[#3D5161] font-bold gap-x-5 gap-y-3 text-center'>
                          <div className='flex flex-col items-start'>
                            <p className='font-medium text-lg text-[#000000]'>{data.production}<span className='text-xs pl-1 text-[#000000]'>KM</span></p>
                            <p className='font-medium text-xs text-[#2D62ED] text-start'>Actual Material Weight</p>
                          </div>
                          <div className='flex flex-col items-start'>
                            <p className='font-medium text-lg text-[#000000]'>{data.productionSupply}<span className='text-xs pl-1 text-[#000000]'>KM</span></p>
                            <p className='font-medium text-xs text-[#9D9D9D] text-start'>Planned Material Weight</p>
                          </div>
                        </div>
                        <div className='flex  justify-start items-center  font-bold gap-x-4 text-center w-full'>
                          <div className="h-3 bg-[#B2BEC39C] rounded-full w-full">
                            <div className="bg-[#2D62ED] h-3 rounded-full" style={{ width: `${data.productionRange}%` }} />
                          </div>
                          <p className='font-bold text-xl text-[#000000]'>{data.productionRange}%</p>
                        </div>
                      </div>
                    </div>
                    <div className='flex flex-col p-3 sm:p-4 bg-[#FFFFFF] rounded-2xl border-t-4 border-[#2D62ED] gap-y-1 shadow-md shadow-[#0000001A] w-full lg:w-[70%] min-w-0'>
                      <div className='flex items-center justify-start gap-2 border-b-2 border-[#E0E7F1] pb-2'>
                        <i class="fa-solid fa-signal text-[#2D62ED] text-ms"></i>
                        <p className='text-[#000000] font-semibold text-xs capitalize'>Material Weights Planned Vs Actual</p>
                      </div>
                      <div className='flex justify-center items-end bg-[#FFFFFF] my-1 h-full p-3 sm:p-5 w-full gap-x-3 sm:gap-x-6 lg:gap-x-10 overflow-x-auto'>
                        {barDataHistory[activeButton].map((bar, index) => (
                          <div
                            key={index}
                            className='rounded-full w-1.5 shrink-0 -rotate-180'
                            style={{ height: bar.height, backgroundColor: bar.bgColor }}
                          >
                            <div
                              className='w-1.5 rounded-full'
                              style={{ height: bar.contentHeight, backgroundColor: bar.contentColor }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className='h-auto shadow-md shadow-[#0000001A] flex p-3 sm:p-4 flex-col items-center justify-start w-full rounded-2xl max-h-full bg-[#FFFFFF]'>
                  <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border-b border-[#EFEFEF] w-full pb-2 sm:pb-0'>
                    <div className='flex items-center gap-2'>
                      <i class="fa-solid fa-leaf text-[#2D62ED] text-sm"></i>
                      <p className='font-semibold text-[#000000] text-xs'>Material Weight Records</p>
                    </div>
                    <div className='flex justify-start sm:justify-center items-center gap-6 sm:gap-10 sm:pr-4 lg:pr-20 w-full sm:w-auto overflow-x-auto'>
                      <div className='flex items-center gap-3 sm:gap-5 border-b-2 border-[#2D62ED] pb-2'>
                        <i class="fa-solid fa-list text-[#2D62ED] text-sm"></i>
                        <p className='font-medium text-[#2D62ED] text-xs whitespace-nowrap'>Product List</p>
                      </div>
                      <div className='flex gap-3 sm:gap-5'>
                        <i class="fa-solid items-center fa-chart-gantt text-[#8D9192] text-sm"></i>
                        <p className='font-medium text-[#8D9192] text-xs whitespace-nowrap'>Product Chart</p>
                      </div>
                    </div>
                  </div>
                  <div className='flex justify-center items-stretch flex-col p-2 sm:p-5 w-full gap-4'>
                    <div className='flex justify-start items-start  w-full gap-4 sm:gap-16 pb-2 mt-2'>
                      <div class="relative border-b w-full sm:w-80">
                        <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                          <i class="fa-solid fa-magnifying-glass w-4 h-4 text-gray-400 text-xs"></i>
                        </div>
                        <input
                          type="text"
                          className="bg-[#FFFFFF] border-b border-transparent text-gray-900 text-base sm:text-xs focus:outline-none focus:border-b-blue-500 w-full ps-10 p-2.5"
                          placeholder="Search by Material Type"
                          value={searchScale}
                          onChange={(e) => setSearchScale(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="w-full overflow-x-auto">
                      <table className="w-full min-w-[480px] text-sm text-left bg-[#FFFFFF] transition-all">
                        <thead className="text-xs text-[#003F5C] bg-[#F4F7FE] border-b border-[#B2BEC3]">
                          <tr>
                            <th className="px-3 sm:px-6 py-3 font-semibold text-xs text-center">Output Name</th>
                            <th className="px-3 sm:px-6 py-3 font-semibold text-xs text-center">Output Type</th>
                            <th className="px-3 sm:px-6 py-3 font-semibold text-xs text-center">Data Time</th>
                          </tr>
                        </thead>
                        {filteredData.length > 0 ? (
                          <tbody className="w-full">
                            {filteredData.map((route, index) => (
                              <React.Fragment key={index}>
                                {/* Row with main details */}
                                <tr
                                  className="border-b border-[#EFEFEF] cursor-pointer hover:bg-[#F4F7FE]"
                                  onClick={() => setIsOpen(!isOpen)}
                                >
                                  <div className=' relative flex  items-center justify-center gap-14  py-4 text-[#707070]'>
                                    <i class=" absolute left-2 sm:left-5 fa-solid fa-chevron-down"></i>
                                    <td scope="row" class=" font-medium text-[#707070] text-[10px]  uppercase text-center pl-2">
                                      {route.routeID}
                                    </td>
                                  </div>
                                  <td>
                                    <div className="flex items-center justify-start">
                                      <div className="flex relative items-center">
                                        <span className="p-1 rounded-full bg-[#EC5967] absolute right-[22px]"></span>
                                        <span className="p-1 rounded-full bg-[#CA4E82] absolute right-[16px]"></span>
                                        <span className="p-1 rounded-full bg-[#00D1DE] absolute right-[10px]"></span>
                                        <span className="p-1 rounded-full bg-[#634F8D] absolute right-[4px]"></span>
                                      </div>
                                      <p className="text-center text-[#707070] text-[10px] font-medium uppercase w-full">
                                        {route.jobOrderID}
                                      </p>
                                    </div>
                                  </td>

                                  <td className="font-medium text-[#707070] text-[10px] uppercase text-center">
                                    {route.dateTime}
                                  </td>
                                </tr>

                                {/* Expanded Material Details (visible on click) */}
                                {isOpen && (
                                  <tr>
                                    <td colSpan={3}>
                                      <div className="w-full overflow-x-auto">
                                      <table className="w-full min-w-[640px] text-sm text-center bg-[#F4F7FE] rounded-xl transition-all">
                                        <thead className="text-xs text-[#003F5C]">
                                          <tr>
                                            <th className="px-3 sm:px-6 py-3">Material</th>
                                            <th className="px-3 sm:px-6 py-3">Weight</th>
                                            <th className="px-3 sm:px-6 py-3">Process ID</th>
                                            <th className="px-3 sm:px-6 py-3">Function</th>
                                            <th className="px-3 sm:px-6 py-3">Route ID</th>
                                            <th className="px-3 sm:px-6 py-3">Job Order ID</th>
                                            <th className="px-3 sm:px-6 py-3">Data Time</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {route.materials.map((material, matIndex) => (
                                            <tr key={matIndex} className="border-b border-[#E0E7F1] hover:bg-[#FFFFFF]">
                                              <td className="px-3 sm:px-6 py-3 uppercase font-medium text-[10px]">
                                                {material.material}
                                              </td>
                                              <td className="px-3 sm:px-6 py-3 uppercase font-medium text-[10px]">
                                                {material.materialWeight}
                                              </td>
                                              <td className="px-3 sm:px-6 py-3 uppercase font-medium text-[10px]">
                                                {material.processID}
                                              </td>
                                              <td className="px-3 sm:px-6 py-3 uppercase font-medium text-[10px]">
                                                {material.function}
                                              </td>
                                              <td className="px-3 sm:px-6 py-3 uppercase font-medium text-[10px]">
                                                {material.routeID}
                                              </td>
                                              <td className="px-3 sm:px-6 py-3 uppercase font-medium text-[10px]">
                                                {material.jobOrderID}
                                              </td>
                                              <td className="px-3 sm:px-6 py-3 uppercase font-medium text-[10px]">
                                                {material.dateTime}
                                              </td>
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                      </div>
                                    </td>
                                  </tr>
                                )}
                              </React.Fragment>
                            ))}
                          </tbody>
                        ) : (
                          <tbody>
                            <tr>
                              <td colSpan={3} className="text-center py-4 text-[#707070]">
                                No results found.
                              </td>
                            </tr>
                          </tbody>
                        )}
                      </table>
                    </div>
                  </div>
                </div>
              </div>
              <div className='flex flex-col justify-start items-center w-full xl:w-[25%] rounded-2xl h-full gap-y-5 sm:gap-y-10'>
                <div className='relative w-full'>
                  <div className='absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none'>
                    <i className='fa-solid fa-magnifying-glass w-4 h-4 text-gray-400'></i>
                  </div>
                  <input
                    type='text'
                    className='bg-[#FFFFFF] border border-gray-300 text-gray-900 text-base sm:text-sm rounded-xl shadow-sm focus:ring-4 focus:ring-[#2D62ED]/30 focus:outline-none focus:border-[#2D62ED] block w-full ps-10 p-2.5'
                    placeholder='Search by Material Name - Type'
                    value={searchAlerts}
                    onChange={(e) => setSearchAlerts(e.target.value)}
                    required
                  />
                </div>
                <div className='w-full bg-[#FFFFFF] rounded-2xl shadow-md overflow-hidden'>
                  <div className='flex justify-start items-center gap-x-2 border-[#EFEFEF] border-b w-[100%]'>
                    <div className='flex justify-start items-center px-4 sm:px-6 py-4'>
                      <span className='p-1 mr-3 sm:mr-5 rounded-full bg-[#EC5967]'></span>
                      <p className='text-[#EC5967] text-sm font-semibold uppercase'>Alerts</p>
                    </div>
                  </div>
                  <div className='flex flex-col justify-start items-center gap-1 w-[100%] px-1.5 text-[#3D5161] overscroll-contain'>
                    {filteredAlerts.length > 0 ? (
                      filteredAlerts.map((alert, index) => (
                        <div
                          key={index}
                          className='flex justify-between items-start w-full border-[#EFEFEF] border-b px-2 py-3 gap-3 sm:gap-5 hover:bg-[#F4F7FE]'
                        >
                          <div className='flex flex-col items-center justify-center w-[20%] shrink-0'>
                            <i className={`fa-solid ${alert.icon} text-lg text-[#EC5967]`}></i>
                            <p className='text-xs text-[#9D9D9D]'>{alert.type}</p>
                          </div>
                          <div className='flex flex-col items-start w-[80%] min-w-0'>
                            <p className='text-sm text-[#464646]'>{alert.description}</p>
                            <div className='flex items-center justify-between w-full'>
                              <p className='font-medium text-[#464646] text-xs uppercase'>ID</p>
                              <p className='font-medium text-[#464646] text-xs'>{alert.id}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className='text-sm text-[#464646] p-4'>No alerts found</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}