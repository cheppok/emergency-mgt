import React from "react";
import Image from "next/image";

const Tactical = () => {
	return (
		<div>
			<p>Tactical</p>
			<section>
				<Image
					src={"/mobile-command.jpg"}
					width={500}
					height={500}
					alt=""
				/>
			</section>
			<section className="m-12 text-7xl">
				<p className="text-red-700 flex justify-center">
					Responsibilities:
				</p>
				<p>
					<p>
						* Developing and implementing response plans and
						strategies.
					</p>
					<p>
						* Allocating and deploying resources, including
						firefighters, medical personnel, and equipment.
					</p>
					<p>
						{" "}
						* Establishing staging areas and incident bases for
						resource coordination.
					</p>
					<p>
						* Ensuring effective communication and coordination
						among responders.
					</p>
					<p>
						{" "}
						* Monitoring the progress of response activities and
						adjusting tactics as needed.
					</p>
					<p>
						{" "}
						* Managing safety and risk factors at the incident site.
					</p>
				</p>
			</section>
		</div>
	);
};

export default Tactical;
