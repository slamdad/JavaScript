// Lunch Picker Program

let lunches = [];

function addLunchToEnd(array, string){
	array.push(string);
	console.log(string + " added to the end of the lunch menu.");
	return array;
}

function addLunchToStart(array, string){
	array.unshift(string);
	console.log(string + " added to the start of the lunch menu.");
	return array;
}

function removeLastLunch(array){
	let removedLastLunch = array.pop();
	if (removedLastLunch){
		console.log(removedLastLunch + " removed from the end of the lunch menu.")
	} else {
		console.log("No lunches to remove.");
	}
	return array;
}

function removeFirstLunch(array){
	let removedFirstLunch = array.shift();
	if (removedFirstLunch){
		console.log(removedFirstLunch + " removed from the start of the lunch menu.")
	} else {
		console.log("No lunches to remove.");
	}
	return array;
}

function getRandomLunch(array){
	if (array.length === 0) {
		console.log("No lunches available.");
	} else {
		const randomIndex = Math.floor(Math.random() * array.length);
  	const randomLunch = array[randomIndex];
  	console.log(`Randomly selected lunch: ${randomLunch}`);
	}
}

function showLunchMenu(array) {
	if (array.length === 0){
		console.log("The menu is empty.");
	} else {
		console.log(`Menu items: ${array.join(", ")}`);
	}
}