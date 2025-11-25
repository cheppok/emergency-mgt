import React from "react";
// import Image from "next/image";

const Avsec = () => {
	return (
		<div>
			<p className="text-5xl text-red-600 justify-self-center-safe underline">
				Service Depts & Others
			</p>
			{/* <section className="flex">
				<Image src={"/security.jpeg"} width={500} height={500} alt="" />
				<Image
					src={"/security2.jpeg"}
					width={500}
					height={500}
					alt=""
				/>
			</section> */}
			<section className="m-12 text-7xl">
				<p className="text-red-700 flex justify-center">
					Service Dept.
				</p>
				<p>Pre-emergency readiness and standby duty</p>
			</section>
			<section className="m-12 text-7xl">
				<p className="text-red-700 flex justify-center">
					Public Affairs
				</p>
				<p>Preservation of Evidence and standby Duty</p>
			</section>
			<section className="m-12 text-7xl">
				<p className="text-red-700 flex justify-center">
					Every Airport Staff
				</p>
				Standby duty... ready to be delegated.
			</section>
		</div>
	);
};

export default Avsec;
