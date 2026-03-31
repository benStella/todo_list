import React from "react";

function Tasks() {
	const TaskList = [
		{ id: 1, task: "task 1" },
		{ id: 2, task: "task 2" },
		{ id: 3, task: "task 3" },
	];

	const taskComplete = () => {
		console.log("task completed");
	};

	return (
		<div>
			<ol>
				{TaskList.map(tasks => (
					<li key={tasks.id}>
						<input type='checkbox' onClick={taskComplete} />
						<label htmlFor='task' className=''>
							{tasks.task}
						</label>
					</li>
				))}
			</ol>
		</div>
	);
}

export default Tasks;
