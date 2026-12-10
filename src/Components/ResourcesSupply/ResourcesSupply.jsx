import DashboardBar from '../DashboardBar/DashboardBar';
import React, { useState } from 'react'
import ResourcesBar from '../ResourcesBar/ResourcesBar';
import SideBar from '../SideBar/SideBar';
import { Link } from 'react-router-dom';
const buttonData = {
    today: {
        production: 7200,
        productionSupply: 5500,
        productionRange: 70,
    },
    yesterday: {
        production: 6100,
        productionSupply: 4900,
        productionRange: 75,
    },
    lastWeek: {
        production: 38000,
        productionSupply: 6200,
        productionRange: 85,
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

const supplierData = {
    today: [
        { supplierName: 'ABC Supplies', supplierCode: 'SUP001', lastMaterial: 'Aluminum', lastOrderDateTime: '09:00 | 10-15-2024' },
        { supplierName: 'XYZ Corp', supplierCode: 'SUP002', lastMaterial: 'Steel', lastOrderDateTime: '11:30 | 10-15-2024' },
    ],
    yesterday: [
        { supplierName: 'LMN Industries', supplierCode: 'SUP003', lastMaterial: 'Copper', lastOrderDateTime: '14:45 | 10-14-2024' },
        { supplierName: 'PQR Ltd.', supplierCode: 'SUP004', lastMaterial: 'Plastic', lastOrderDateTime: '16:15 | 10-14-2024' },
    ],
    lastWeek: [
        { supplierName: 'EFG Trading', supplierCode: 'SUP005', lastMaterial: 'Wood', lastOrderDateTime: '09:30 | 10-08-2024' },
        { supplierName: 'HIJ Supplies', supplierCode: 'SUP006', lastMaterial: 'Concrete', lastOrderDateTime: '10:00 | 10-09-2024' },
    ],
};

const alertsData = {
    today: [
        {
            id: '40127731',
            icon: 'fa-warehouse',
            type: 'Warehouse',
            description: 'New stock received',
        },
        {
            id: '40127732',
            icon: 'fa-rocket',
            type: 'Machine',
            description: 'Machine started successfully',
        },
    ],
    yesterday: [
        {
            id: '40127733',
            icon: 'fa-warehouse',
            type: 'Warehouse',
            description: 'Stock levels updated',
        },
        {
            id: '40127734',
            icon: 'fa-rocket',
            type: 'Machine',
            description: 'Machine maintenance alert',
        },
    ],
    lastWeek: [
        {
            id: '40127735',
            icon: 'fa-warehouse',
            type: 'Warehouse',
            description: 'Inventory audit completed',
        },
        {
            id: '40127736',
            icon: 'fa-rocket',
            type: 'Machine',
            description: 'Machine recalibration required',
        },
    ],
};




export default function ResourcesSupply() {

    const [activeButton, setActiveButton] = useState('today');
    const [searchSupplier, setSearchSupplier] = useState('');
    const [searchAlerts, setSearchAlerts] = useState('');
    const [data, setData] = useState({ ...buttonData.today });

    const handleButtonClick = (button) => {
        if (buttonData.hasOwnProperty(button)) {
            setActiveButton(button);
            setData(buttonData[button]);
        } else {
            console.error(`Button "${button}" not found in buttonData.`);
        }
    };
    const filteredData = supplierData[activeButton].filter(item =>
        item.supplierName.toLowerCase().includes(searchSupplier.toLowerCase())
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
                                    <p className='font-semibold text-sm sm:text-base text-[#003F5C]'>Resources \ Materials \ Supply</p>
                                    <Link to={'/AddCataloge'} className='text-[#FFFFFF] bg-[#2D62ED] hover:bg-[#2552c9] transition shadow-md font-medium uppercase text-xs px-5 py-2.5 rounded-xl whitespace-nowrap self-end sm:self-auto'>
                                        <i class="fa-solid fa-plus pr-4 "></i>
                                        add new
                                    </Link>
                                </div>
                                <div className='flex items-center justify-between w-full gap-3 h-auto '>
                                    <div className='flex flex-col lg:flex-row justify-between items-stretch gap-3 sm:gap-5 h-full w-full'>
                                        <div className='flex flex-col p-3 sm:p-4 bg-[#FFFFFF] rounded-2xl border-t-4 border-[#2D62ED] gap-y-1 shadow-md shadow-[#0000001A] w-full lg:w-[30%]'>
                                            <div className='flex items-center justify-start gap-2 border-b-2 border-[#E0E7F1] pb-2'>
                                                <i class="fa-solid fa-leaf text-[#2D62ED] text-ms"></i>
                                                <p className='text-[#000000] font-semibold text-xs capitalize'>Total Material Consumption</p>
                                            </div>
                                            <div className='flex flex-col items-start bg-[#FFFFFF] my-1 h-auto p-2 w-full gap-y-6 sm:gap-y-10'>
                                                <div className='flex flex-wrap justify-start items-center text-[#3D5161] font-bold gap-x-6 sm:gap-x-8 gap-y-3 text-center'>
                                                    <div className='flex flex-col items-start'>
                                                        <p className='font-medium text-lg text-[#000000]'>{data.production} <span className='text-xs pl-1 text-[#000000]'>KM</span></p>
                                                        <p className='font-medium text-xs text-[#2D62ED]'>Total Production</p>
                                                    </div>
                                                    <div className='flex flex-col items-start'>
                                                        <p className='font-medium text-lg text-[#000000]'>{data.productionSupply}<span className='text-xs pl-1 text-[#000000]'>KM</span></p>
                                                        <p className='font-medium text-xs text-[#9D9D9D]'>Planned Supply</p>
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
                                                <p className='text-[#000000] font-semibold text-xs capitalize'>Material Supply Vs Demand</p>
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
                                            <p className='font-semibold text-[#000000] text-xs'>Material Supplier Records</p>
                                        </div>
                                        <div className='flex justify-start sm:justify-center items-center gap-6 sm:gap-10 sm:pr-4 lg:pr-20 w-full sm:w-auto overflow-x-auto'>
                                            <div className='flex items-center gap-3 sm:gap-5 border-b-2 border-[#2D62ED] pb-2'>
                                                <i class="fa-solid fa-list text-[#2D62ED] text-sm"></i>
                                                <p className='font-medium text-[#2D62ED] text-xs whitespace-nowrap'>Material List</p>
                                            </div>
                                            <div className='flex gap-3 sm:gap-5'>
                                                <i class="fa-solid items-center fa-braille text-[#8D9192] text-sm"></i>
                                                <p className='font-medium text-[#8D9192] text-xs whitespace-nowrap'>Material Supply</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='flex justify-center items-stretch flex-col p-2 sm:p-5 w-full gap-4 overflow-x-auto'>
                                        <div className='flex justify-start items-start  w-full gap-4 sm:gap-16 pb-2 mt-2'>
                                            <div className="relative border-b w-full sm:w-80">
                                                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                                    <i className="fa-solid fa-magnifying-glass w-4 h-4 text-gray-400 text-xs"></i>
                                                </div>
                                                <input
                                                    type="text"
                                                    className="bg-[#FFFFFF] border-b border-transparent text-gray-900 text-base sm:text-xs focus:outline-none focus:border-b-blue-500 w-full ps-10 p-2.5"
                                                    placeholder="Search by Material Type"
                                                    value={searchSupplier}
                                                    onChange={(e) => setSearchSupplier(e.target.value)}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <table className="w-full min-w-[520px] text-sm text-left rtl:text-right bg-[#FFFFFF]">
                                            <thead className="text-xs text-[#707070] bg-[#F4F7FE] border-b border-[#B2BEC3] py-4 px-20">
                                                <tr>
                                                    <th scope="col" className="px-3 sm:px-6 py-3 font-semibold text-xs text-[#003F5C] capitalize text-center">
                                                        Supplier name
                                                    </th>
                                                    <th scope="col" className="px-3 sm:px-6 py-3 font-semibold text-xs text-[#003F5C] capitalize text-center">
                                                        Supplier code
                                                    </th>
                                                    <th scope="col" className="px-3 sm:px-6 py-3 font-semibold text-xs text-[#003F5C] capitalize text-center">
                                                        last Material
                                                    </th>
                                                    <th scope="col" className="px-3 sm:px-6 py-3 font-semibold text-xs text-[#003F5C] capitalize text-center">
                                                        last order date time
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredData.length > 0 ? (
                                                    filteredData.map((item, index) => (
                                                        <tr key={index} className="border-b text-[#EFEFEF] hover:bg-[#F4F7FE]">
                                                            <div className='flex justify-start items-center  py-4 '>
                                                                <i class="fa-solid fa-angles-down  rounded-full "></i>
                                                                <td scope="row" class=" font-medium text-[#707070] text-[10px]  uppercase text-center w-full">
                                                                    {item.supplierName}
                                                                </td>
                                                            </div>
                                                            <td className="font-medium text-[#707070] text-[10px] uppercase text-center">
                                                                {item.supplierCode}
                                                            </td>
                                                            <td className="font-medium text-[#707070] text-[10px] uppercase text-center">
                                                                {item.lastMaterial}
                                                            </td>
                                                            <td className="font-medium text-[#707070] text-[10px] uppercase text-center">
                                                                {item.lastOrderDateTime}
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="4" className="text-center py-4 text-[#707070]">
                                                            No results found.
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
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