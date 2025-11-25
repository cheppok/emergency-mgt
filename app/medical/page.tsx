import React from "react";
import Image from "next/image";

const Airlines = () => {
	return (
		<div>
			<p className="text-5xl text-red-600 justify-self-center-safe">
				Medical
			</p>
			<section className="flex">
				<Image src={"/op3.jpg"} width={500} height={500} alt="" />
				<Image src={"/op4.jpg"} width={500} height={500} alt="" />
				<Image src={"/op5.jpg"} width={500} height={500} alt="" />
			</section>
			<section className="m-12 text-7xl">
				<p className="text-red-700 flex justify-center">
					Responsibilities:
				</p>
				<div className=" flex flex-col gap-4">
					<p>
						* From the EOC, the medical team leader will determine:
						What staff shall report to the command station/incident
						site;
					</p>
					<p>
						* What staff shall prepare the temporary hospital at the
						resuscitation center.
					</p>
					<p>
						{" "}
						* Upon arrival at the command station/accident site,
						report to the ARFFS.
					</p>
					<p>
						* The medical team leader at the accident site monitors
						triage and coordinates his team’s activities.(All
						occupants of the aircraft involved, whether dead,
						injured or uninjured, must wear a triage tag for
						identification purposes).
					</p>
					<p>
						{" "}
						* Ensure that victims are ptoperly handled to avoid
						worsening their condition.
					</p>
				</div>
			</section>
		</div>
	);
};

export default Airlines;
