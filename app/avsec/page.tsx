import React from "react";
import Image from "next/image";

const Avsec = () => {
	return (
		<div>
			<p className="text-5xl text-red-600 justify-self-center-safe">
				Security
			</p>
			<section className="flex">
				<Image src={"/security.jpeg"} width={500} height={500} alt="" />
				<Image
					src={"/security2.jpeg"}
					width={500}
					height={500}
					alt=""
				/>
			</section>
			<section className="m-12 text-7xl">
				<p className="text-red-700 flex justify-center">
					Responsibilities:
				</p>
				<div className=" flex flex-col gap-4">
					<p>
						* The first Security officer to arrive will assume
						security responsibility, immediately establish free
						traffic lanes or ingress and egress roads and driveways
						for emergency vehicles.
					</p>
					<p>
						* Three Traffic Control Points(TCP) will be established.
						TCP ALPHA will be established on the access road at the
						entrance to the (new) main airport terminal access road.
						TCP BRAVO will be established on the road to Terminal
						Building. TCP CHARLIE will be established on the road to
						the staging point.
					</p>
					<p>
						{" "}
						* Security personnel and police will be needed to handle
						traffic in the vicinity of the accident site, to admit
						authorized emergency personnel and to keep unauthorized
						persons from the accident site, and to assume custody of
						personal effects removed from the aircraft.
					</p>
					<p>
						* The emergency site will be cordoned off as soon as
						possible to exclude intruders, press, sightseers,
						onlookers and souvenir hunters.
					</p>
					<p>
						{" "}
						* Special security provisions are necessary to protect
						the flight data and cockpit voice recorders.
					</p>
					<p>
						{" "}
						* Additional security will be effected to protect any
						mail involved, secure any dangerous goods which may be
						present, or to protect personnel from exposure to
						radioactive materials.
					</p>
				</div>
			</section>
		</div>
	);
};

export default Avsec;
