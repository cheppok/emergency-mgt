import Image from "next/image";

export default function Home() {
	return (
		<>
			<h1 className="text-3xl justify-self-center">
				Emergency Management
			</h1>
			<h2 className="text-7xl text-green-500 italic justify-self-center">
				You are all welcome
			</h2>
			<section className="flex justify-start items-center gap-6 ml-8">
				<div className="h-full">
					<h2 className="text-2xl text-rose-700 underline italic">
						About the instructor
					</h2>
					<Image
						src={"/author.jpg"}
						height={400}
						width={400}
						alt="eoc"
					/>
				</div>
				<div className="text-2xl text-gray-950">
					<h2>Instructor:</h2>
					<h2>Okwechime Peter</h2>
				</div>
			</section>
			<section className="text-7xl m-12">
				<p className="text-red-700 underline flex justify-center">
					Introduction
				</p>
				<p>
					Aircraft emergency management is a critical aspect of
					aviation safety and involves procedures, protocols, and
					strategies for handling various emergency situations that
					can occur before, during, or after a flight. These
					emergencies can range from minor incidents to
					life-threatening crises. Effective emergency management is
					essential to ensure the safety of passengers, crew members,
					and the aircraft itself.
				</p>
			</section>
		</>
	);
}
