import React from "react";
import Image from "next/image";

const Airlines = () => {
	return (
		<div>
			<p className="text-5xl text-red-600 justify-self-center-safe">
				Airline
			</p>
			<section className="flex">
				<Image src={"/airline1.jpg"} width={500} height={500} alt="" />
				<Image src={"/airline2.jpg"} width={500} height={500} alt="" />
				<Image src={"/airline3.jpg"} width={500} height={500} alt="" />
			</section>
			<section className="m-12 text-7xl">
				<p className="text-red-700 flex justify-center">
					Responsibilities:
				</p>
				<div className=" flex flex-col gap-4">
					<p>* The Station Manager reports to the EOC immediately</p>
					<p>* Applies the airline’s emergency procedures.</p>
					<p>
						{" "}
						* Staff assigned to lend assistance at the accident site
						report to the assembly point/rendavous and await
						instructions from the EOC.
					</p>
					<p>
						* Provide any information likely to be of use to
						intervention units (number and names of passengers, type
						of cargo, etc.,).
					</p>
					<p>
						{" "}
						* Ensure that transportation is available for uninjured
						passengers between the accident site and the (name of
						site, hotel etc.).
					</p>
					<p> * Provides a waiting room for close relatives.</p>
					<p> * Handles media inquiries.</p>
					<p>
						{" "}
						* Collaborates with the airport management to remove the
						aircraft or debris .
					</p>
				</div>
			</section>
		</div>
	);
};

export default Airlines;
