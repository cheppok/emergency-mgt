import Image from "next/image";

export default function Eoc() {
	return (
		<>
			<div>
				<Image src={"/eoc.jpeg"} height={1000} width={1000} alt="eoc" />
			</div>
			<section className="text-7xl m-12">
				<p>
					<p className="text-red-700 flex justify-center">
						Objective:
					</p>
					The strategic level focuses on the overall goals and
					policies related to aircraft emergency management. It
					involves high-level decision-making and coordination among
					various departments, agencies, organizations, and
					authorities.
				</p>
			</section>
			<section className="text-7xl m-12">
				<p className="text-red-700 flex justify-center">
					Composition/structure
				</p>
				<p>Who should and who should not be found here.</p>
				<p className="text-red-700 flex justify-center">
					Responsibilities:
				</p>
				<div className="flex flex-col gap-6 mt-4">
					* Establishing policies and guidelines for responding to
					aircraft emergencies.
					<p>
						* Allocating resources and assets to support the
						response efforts.
					</p>{" "}
					<p>
						* Coordinating all departments, assisting agencies and
						relevant government agencies.
					</p>{" "}
					<p>
						* Communicating with airline executives and senior
						management to provide updates and make strategic
						decisions.
					</p>{" "}
					<p>
						*Addressing potential public relations and media
						management issues.
					</p>{" "}
					<p>
						* To give support to the Tactical commanders by the
						provision of resources.
					</p>{" "}
					<p>
						{" "}
						* To determine plans for the return to a state of
						normality once the incident is brought under control.
					</p>
				</div>
			</section>
		</>
	);
}
