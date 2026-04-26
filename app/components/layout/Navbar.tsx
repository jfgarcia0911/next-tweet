'use client'
import React, {useState} from "react";
import TwitterIcon from "../icons/TwitterIcon";
import {navMenu} from "@/constants/navMenu"

export default function Navbar() {
  const [isActive, setIsActive] = useState<string>("home")

	return (
		<header className="flex flex-col text-white w-80  px-10 h-screen pt-5 pb-10">
      <div className=" flex justify-start hover:bg-neutral-900 p-3  rounded-full">
				<TwitterIcon className="h-5 w-5" />
      </div>
			<ul className="">
				{navMenu.map((menu, index) => {
					return (
						<li 
            onClick={()=> setIsActive(menu.active)}
            key={index} className="flex items-center cursor-pointer group ">
							<div className=" flex justify-center group-hover:bg-neutral-900 pl-3 pr-2 py-3  rounded-l-3xl">
								<menu.icon active={isActive === menu.active} className="h-5 w-5  " />
							</div>
							<span className={`${isActive === menu.active && "font-bold"}  pl-2 pr-5 py-3 rounded-r-3xl group-hover:bg-neutral-900`}>{menu.title}</span>
						</li>
           
					);
				})}
			</ul>
      <div className=" inline-flex justify-start items-end hover:bg-neutral-900 p-3 mt-auto  ">
				<TwitterIcon className="h-5 w-5" />
      </div>
		</header>
	);
}
