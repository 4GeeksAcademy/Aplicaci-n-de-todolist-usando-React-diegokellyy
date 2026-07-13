import React, { useState } from "react";

//include images into your bundle


//create your first component
const Home = () => {
	const [todos, setTodos] = useState([]);
	const [input, setInput] = useState("");
	return (
		<div className="container mt-5">
			<h1>todos</h1>

			<input
				type="text"
				placeholder="What needs to be done?"
				value={input}
				onChange={(e) => setInput(e.target.value)}
				onKeyDown={(e) => {
					if (e.key === "Enter" && input.trim() !== "") {
						setTodos([...todos, input])
						setInput("")
					}
				}}
				/>
				<ul>
					
					{todos.length === 0 ?  (
						<li>No hay tareas, añadir tareas</li>
					) : (
					
					todos.map((todo, index) => (
						<li key={index}>
							{todo}
							<span
							className="delete"
							onClick={() => {
								setTodos(todos.filter((_, i) => i !== index));
							}}
							>
							
							❌
							</span>
						</li>
					))
				)}
				</ul>
				<p>{todos.length} items left</p>
		</div>
	); 
};

export default Home;