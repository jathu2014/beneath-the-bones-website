const animals = {
  dolphin: {
    name: 'Dolphin', scientific: 'A highly social marine mammal', model: 'assets/models/dolphin.glb',
    description: 'Dolphins are intelligent, social marine mammals. They use sound to communicate and navigate, and often live in groups called pods.'
  },
  turtle: {
    name: 'Sea Turtle', scientific: 'An ancient traveller of the sea', model: 'assets/models/sea-turtle.glb',
    description: 'Sea turtles are long-distance ocean travellers. Their streamlined shells and powerful flippers help them move through the water, while many return to the beaches where they hatched to nest.'
  },
  manta: {
    name: 'Manta Ray', scientific: 'The ocean’s graceful giant', model: 'assets/models/manta-ray.glb',
    description: 'Manta rays glide through warm seas using broad, wing-like pectoral fins. They feed mainly on tiny plankton, which they filter from the water as they swim.'
  }
};

const select = document.getElementById('animalSelect');
const viewer = document.getElementById('animalViewer');
const notice = document.getElementById('modelNotice');

function showAnimal(key) {
  const animal = animals[key];
  viewer.pause();
  viewer.src = animal.model;
  viewer.alt = `3D model of a ${animal.name.toLowerCase()}`;
  document.getElementById('animalTitle').textContent = animal.name;
  document.getElementById('animalScientific').textContent = animal.scientific;
  document.getElementById('animalDescription').textContent = animal.description;
  notice.innerHTML = `Add the ${animal.name.toLowerCase()} model at <code>${animal.model}</code> to display it.`;
  notice.hidden = false;
  viewer.addEventListener('load', () => { notice.hidden = true; }, { once: true });
  viewer.addEventListener('error', () => { notice.hidden = false; }, { once: true });
}

select.addEventListener('change', () => showAnimal(select.value));
showAnimal(select.value);
