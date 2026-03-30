import React from "react";

function Tasks() {
	return (
		<div>
			<ol>
				<li>
					<input type='checkbox' />
					<label htmlFor='task' className=''>
						Task 1
					</label>
				</li>
				<li>
					<input type='checkbox' />
					<label htmlFor='task'>Task 2</label>
				</li>
				<li>
					<input type='checkbox' />
					<label htmlFor='task'>Task 3</label>
				</li>
			</ol>
		</div>
	);
}

export default Tasks;
