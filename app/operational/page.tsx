import React from "react";
import Image from "next/image";

const Operational = () => {
	return (
		<div className="p-6">
			<div className="text-red-700 text-7xl flex justify-center underline">
				Operational Level
			</div>
			<div className="h-[550px] w-screen bg-amber-200">
				<Image src={"/op1.jpg"} height={500} width={500} alt="" />
			</div>
			<div className="flex gap-4">
				<Image src={"/op3.jpg"} height={500} width={500} alt="" />
				<Image src={"/op4.jpg"} height={500} width={500} alt="" />
			</div>
			<div className="flex gap-4">
				<Image src={"/op5.jpg"} height={500} width={500} alt="" />
				<Image src={"/op6.jpg"} height={500} width={500} alt="" />
			</div>
			<section className="text-7xl">
				<p className="text-red-700 text-7xl flex justify-center underline">
					{" "}
					Responsibilities:
				</p>
				<p> * Suppressing fires</p>
				<p> * Conducting search and rescue operations</p>
				<p> * Providing medical care and triage</p>
				<p> * evacuations passengers and crew</p>
				<p> * mitigating hazardous materials</p>
				<p> * Preservation of Evidence</p>
			</section>
			<section className="text-5xl mt-6 bg-gray-950 text-white gap-3 flex flex-col">
				<p>
					this level will be activated first, with the other levels
					coming into being with the escalation of the incident.
				</p>
				<p>
					The Rescue and Fire Fighting Service will (normally) act as
					the co-coordinator of this response at the scene.
				</p>
				<p>
					The command of the resources belonging to any
					agency/department will be retained by that
					agency/department.
				</p>
			</section>
		</div>
	);
};

export default Operational;
