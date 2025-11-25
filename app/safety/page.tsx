import React from "react";
// import Image from "next/image";

const Avsec = () => {
	return (
		<div>
			<p className="text-5xl text-red-600 justify-self-center-safe">
				Safety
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
					Responsibilities:
				</p>
				<div className=" flex flex-col gap-4">
					<p>* Activation of EOC</p>
					<p>* Detailing incident board</p>
					<p>* Make available documents needed(AEP etc)</p>
				</div>
			</section>
		</div>
	);
};

export default Avsec;
