// TODO: Import the Pet model
const p = require('../models/petModel.js')

// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data from req.params or req.body
//   - Call the appropriate Pet model method
//   - Send the appropriate response with the correct status code

module.exports.createPet = (req, res) => {
  // Parse the name from req.body
  // If name is missing, send a 400 response with an error message
  // Otherwise, create the pet and send a 201 response
  const { name } = req.body;
  if (!name) {
    return res.status(400).send({ message: "Invalid Name" });
  }

  const newPet = p.create(name);
  res.status(201).send(newPet);
};

module.exports.listPets = (req, res) => {
  // Get all pets and send them
  res.status(200).send(p.list())
};

module.exports.getPet = (req, res) => {
  // Parse the id from req.params (remember to convert to a Number!)
  // If the pet is not found, send a 404 response with an error message
  // Otherwise, send the pet
  const { id } = req.params;
  if (!id) {
    return res.status(400).send({ message: "Invalid ID" });
  }

  const pet = p.find(Number(id));
  if (pet === undefined) return res.status(404).send({ message: "Pet Not Found" });
  res.status(200).send(pet);
};

module.exports.updatePet = (req, res) => {
  // Parse the id from req.params and the name from req.body
  // If name is missing, send a 400 response
  // If the pet is not found, send a 404 response
  // Otherwise, send the updated pet
  const { id } = req.params;
  const { name } = req.body;
  if (!name) {
    return res.status(400).send({ message: "Invalid Name" });
  }

  const pet = p.update(Number(id), name);
  if (pet === null) {
    return res.status(404).send({ message: "Pet Not Found" });
  }
  res.status(200).send(pet);
};

module.exports.deletePet = (req, res) => {
  // Parse the id from req.params
  // If the pet is not found, send a 404 response
  // Otherwise, send the deleted pet
  const { id } = req.params;
  if (!id) {
    return res.status(400).send({ message: "Invalid ID" });
  }

  const pet = p.destroy(Number(id));
  if (pet === null) return res.status(404).send({ message: "Pet Not Found" });
  res.status(200).send(pet);
};
