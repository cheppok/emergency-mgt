import React from "react";
import Link from "next/link";

const Header = () => {
	return (
		<div className="h-32 w-screen bg-gray-900 text-white text-2xl sticky top-0 flex flex-col justify-evenly p-3  ">
			<div className=" flex gap-6 underline justify-center items-center">
				<Link href={"/"}>Home</Link>
				<Link href={"/control"}>Command and Control</Link>
				<Link href={"/operational"}>Operational Level</Link>
				<Link href={"/eoc"}>Strategic Level</Link>
				<Link href={"/tactical"}>Tactical Level</Link>
				<Link href={"/avsec"}>AVSEC</Link>
				<Link href={"/airlines"}>Airlines</Link>
				<Link href={"/medical"}>Medical</Link>
				<Link href={"/safety"}>Safety</Link>
			</div>
			<div className="flex gap-8 underline justify-center items-center">
				<Link href={"/others"}>Service Depts & Others</Link>
			</div>
		</div>
	);
};

export default Header;
