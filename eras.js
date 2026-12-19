const prison_eras = [
	"Pandora's Era",
	"Gaia's Era",
	"Eleos 69 Era",
	"Mangroves' Era",
	"End of Rapid Progress"
]

function update_gui(){
	let prison_name_elm = document.getElementById("prison_name");
	prison_name_elm.textContent = window.prison_names[window.prison_index];
	let eras_elm = document.getElementById("buttons");
	eras_elm.innerHTML = "";
	prison_eras.forEach((era) => {
		let button = document.createElement("input");
		button.type = "button";
		button.value = era;
		button.addEventListener("click", () => window.on_choice(era))
		eras_elm.appendChild(button);
		let space = document.createTextNode(" ");
		eras_elm.appendChild(space);
	});
	document.getElementById("correct").innerText = window.score;
	document.getElementById("total").innerText = window.prisons_completed;
	document.getElementById("precent").textContent = Math.floor(100*(window.score/window.prisons_completed)) || 0
}

function on_choice(era){
	let answer_status_elm = document.getElementById("prior_answer");
	let current_prison = window.prison_names[window.prison_index];
	window.prisons_completed += 1
	if(window.prison_list[current_prison] === era){
		answer_status_elm.innerText = `Correct. ${current_prison} is part of ${era}`;
		window.score += 1
	}
	else{
		answer_status_elm.innerText = `Incorrect. ${current_prison} is not part of ${era} (it is part of ${window.prison_list[current_prison]})`;
	}

	window.prison_index = Math.round(Math.random() * (window.prison_names.length-1));
	update_gui()
}

async function main(){

	window.prison_list = await ((await fetch("eras.json")).json())
	console.log(prison_list);
	window.prison_names = Object.keys(prison_list);
	window.prison_index = 0;

	window.prisons_completed = 0;
	window.score = 0

	update_gui()

}

main();

