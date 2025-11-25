import React from "react";

const Control = () => {
	return (
		<>
			<div className="text-6xl flex flex-col items-center m-12 ">
				<p className="text-red-500  underline">Command and control</p>
				<p>
					Command and control in an aircraft emergency refers to the
					structured organization and decision-making process used to
					manage the situation effectively. This process involves
					establishing clear lines of authority, communication, and
					coordination to ensure that all actions are taken promptly
					and in a coordinated manner
				</p>
				<p className="italic mt-6 font-bold text-green-700">
					{" "}
					Question: why must we establish Command and Control?
				</p>
			</div>
			<div>
				<p className="text-red-800 underline text-7xl flex justify-center mt-16">
					Command levels
				</p>
			</div>
			<div className="bg-gray-800 text-white m-6 p-12 text-7xl flex flex-col gap-8 items-center">
				<p> * STRATEGIC </p>
				<p>* TACTICAL</p>
				<p>* OPERATIONAL</p>
			</div>
		</>
	);
};

export default Control;
