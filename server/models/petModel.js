// A helper for generating unique IDs
let id = 1;
const getId = () => id++;

// TODO: Create an in-memory "database" array with 2-3 starter pets.
// Each pet should have an id (from getId) and a name.

const pets = [
    {id: getId(), name: 'sam'}, {id: getId(), name: 'cam'}, {id: getId(), name: 'maam'}
]

// TODO: Create a new pet and add it to the array. Return the new pet.
module.exports.create = (name) => {
    const pet = {id: getId(), name: name}
    pets.push(pet);
    return {...pet};
}

// TODO: Return a copy of all pets.
module.exports.list = () => {
    return JSON.parse(JSON.stringify(pets));
}

// TODO: Find and return a single pet by its ID.
module.exports.find = (id) => {
    const pet = pets.find((p) => p.id === id)
    if (pet === undefined) {
        return undefined;
    }
    return {...pet};
}

// TODO: Update the name of a pet. Return the updated pet,
// or null if not found.
module.exports.update = (id, newName) => {
    const pet = pets.find((p) => p.id === id);
    if (pet != undefined) {
        pet.name = newName;
        return {...pet};
    }
    return null;
}

// TODO: Remove a pet from the array. Return the deleted pet,
// or null if not found.
module.exports.destroy = (id) => {
    const idx = pets.findIndex((p) => p.id === id);
    if (idx != -1) {
        const pet = pets[idx];
        pets.splice(idx,1);
        return {...pet};
    }
    return null;
}
