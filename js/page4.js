const animals = {
  dolphin: {
    name: 'Dolphin', scientific: 'A highly social marine mammal', model: 'assets/models/dolphin.glb',
    heading: 'Dolphins of Sri Lanka: Guardians of Our Waters',
    description: 'Dolphins are highly intelligent marine mammals vital to maintaining the health and balance of ocean ecosystems. Sri Lanka’s unique geographic location and deep coastal trenches attract a remarkable diversity of cetaceans, hosting populations of spinner, bottlenose, striped, and spotted dolphins. Often seen gliding alongside boats in pods, Sri Lankan dolphins showcase the rich marine biodiversity of the Indian Ocean. Protecting these animals and practicing responsible, eco-friendly dolphin watching helps preserve their natural habitat.'
  },
  turtle: {
    name: 'Sea Turtle', scientific: 'An ancient traveller of the sea', model: 'assets/models/sea-turtle.glb',
    heading: 'Sea Turtles of Sri Lanka: Protecting Ancient Mariners',
    description: 'Sea turtles play a crucial role in keeping marine ecosystems healthy, including maintaining seagrass beds and coral reefs. Sri Lanka’s coastline is a significant habitat where five species—the green, olive ridley, hawksbill, loggerhead, and leatherback—come ashore to nest. Facing threats such as habitat loss and ocean pollution, these reptiles benefit from effective local conservation and responsible coastal tourism. Supporting ethical turtle-watching practices helps protect them and preserve Sri Lanka’s coastal heritage.'
  },
  manta: {
    name: 'Manta Ray', scientific: 'The ocean’s graceful giant', model: 'assets/models/manta-ray.glb',
    heading: 'Manta Rays of Sri Lanka: Gentle Giants of the Deep',
    description: 'Manta rays are peaceful filter-feeders with large brains for fish, making them remarkably capable marine animals. Oceanic manta rays are recorded in Sri Lankan waters, where seasonal changes in their occurrence have been reported along the west and east coasts. They feed on plankton and travel through open water, but local movements and feeding locations are still not fully understood. Mantas reproduce slowly and face risks from fishing bycatch, so research and responsible conservation are important for protecting them.'
  }
};

const select = document.getElementById('animalSelect');
const viewer = document.getElementById('animalViewer');
const notice = document.getElementById('modelNotice');
const infoSections = document.getElementById('animalInfoSections');

function showAnimal(key) {
  const animal = animals[key];
  viewer.pause();
  viewer.setAttribute('src', animal.model);
  viewer.alt = `3D model of a ${animal.name.toLowerCase()}`;
  document.getElementById('animalTitle').textContent = animal.name;
  document.getElementById('animalScientific').textContent = animal.scientific;
  infoSections.replaceChildren((() => {
    const section = document.createElement('section');
    section.className = 'animal-info-section';
    const title = document.createElement('h3');
    title.textContent = animal.heading;
    const paragraph = document.createElement('p');
    paragraph.textContent = animal.description;
    section.append(title, paragraph);
    return section;
  })());
  notice.innerHTML = `Loading ${animal.name.toLowerCase()} model…`;
  notice.hidden = false;
}

select.addEventListener('change', () => showAnimal(select.value));
showAnimal(select.value);
viewer.addEventListener('load', () => { notice.hidden = true; });
viewer.addEventListener('error', () => {
  notice.innerHTML = `Could not load <code>${viewer.getAttribute('src')}</code>. Check that the GLB file exists and is a valid model.`;
  notice.hidden = false;
});
