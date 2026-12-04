const animals = {
  dolphin: {
    name: 'Dolphin', scientific: 'A highly social marine mammal', model: 'assets/models/dolphin.glb',
    sections: [
      ['Meet the dolphin', 'Dolphins are toothed whales and air-breathing marine mammals. Their streamlined bodies, powerful tails, and pectoral flippers help them travel efficiently through the sea. They use clicks and whistles to communicate, navigate, and locate prey through echolocation. Many species live in social groups called pods.'],
      ['Dolphins of Sri Lanka', 'Sri Lankan waters host several dolphin species. Spinner dolphins are especially familiar in offshore sightings, while bottlenose, striped, and Risso’s dolphins have also been documented. Species presence varies with location, season, and sea conditions, so a sighting is never guaranteed.'],
      ['Where they are found', 'Dolphins are seen around the island’s coast, including the Kalpitiya area in the northwest, the southern coast, and the waters off Trincomalee in the east. Trincomalee Bay and nearby offshore waters provide varied habitats, from sheltered shallow bays to deep water close to shore. Responsible viewing keeps a respectful distance and avoids disturbing the animals.']
    ]
  },
  turtle: {
    name: 'Sea Turtle', scientific: 'An ancient traveller of the sea', model: 'assets/models/sea-turtle.glb',
    sections: [
      ['Built for ocean journeys', 'Sea turtles are reptiles that breathe air but spend most of their lives at sea. Their flattened, streamlined shells and strong flippers help them travel long distances. Depending on the species, they feed on seagrass, jellyfish, sponges, or other marine life. Females come ashore to lay eggs in sandy nests.'],
      ['Turtles of Sri Lanka', 'Five species nest on Sri Lankan beaches: green, olive ridley, hawksbill, loggerhead, and leatherback turtles. They differ in size, diet, and nesting patterns. Green turtles are often associated with seagrass feeding grounds, while leatherbacks are the largest sea turtles and have a specialised diet centred on jellyfish.'],
      ['Coasts and nesting places', 'Nesting beaches occur around the island, with important sites along the western, southern, and southeastern coasts. Rekawa, Kosgoda, and beaches near Tangalle are among the locations associated with nesting and conservation work. Nesting activity is seasonal; artificial lights, disturbance, litter, and changes to beaches can put eggs and hatchlings at risk.']
    ]
  },
  manta: {
    name: 'Manta Ray', scientific: 'The ocean’s graceful giant', model: 'assets/models/manta-ray.glb',
    sections: [
      ['Meet the manta ray', 'Manta rays are large, flattened rays with broad triangular pectoral fins and distinctive paired lobes beside the mouth. They are filter feeders, swimming with their mouths open to collect tiny plankton and other small organisms. Their graceful movements and large size make them among the ocean’s most recognisable rays.'],
      ['Mantas in Sri Lankan waters', 'Research and fisheries records document oceanic manta rays and other mobulid rays in Sri Lankan waters. These animals move through the open ocean, and information about local movements and population patterns remains limited. Encounters depend on season, location, and ocean conditions.'],
      ['Where and when to look', 'Manta rays have been reported around Sri Lanka’s coast, with fisheries observations describing seasonal changes between western and eastern waters. Such records do not guarantee sightings at any particular site. Mantas face pressure from accidental capture in fishing gear, so responsible wildlife tourism and careful fisheries monitoring matter for their conservation.']
    }
  }
};

const select = document.getElementById('animalSelect');
const viewer = document.getElementById('animalViewer');
const notice = document.getElementById('modelNotice');
const infoSections = document.getElementById('animalInfoSections');

function showAnimal(key) {
  const animal = animals[key];
  viewer.pause();
  viewer.src = animal.model;
  viewer.alt = `3D model of a ${animal.name.toLowerCase()}`;
  document.getElementById('animalTitle').textContent = animal.name;
  document.getElementById('animalScientific').textContent = animal.scientific;
  infoSections.replaceChildren(...animal.sections.map(([heading, text]) => {
    const section = document.createElement('section');
    section.className = 'animal-info-section';
    const title = document.createElement('h3');
    title.textContent = heading;
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    section.append(title, paragraph);
    return section;
  }));
  notice.innerHTML = `Add the ${animal.name.toLowerCase()} model at <code>${animal.model}</code> to display it.`;
  notice.hidden = false;
  viewer.addEventListener('load', () => { notice.hidden = true; }, { once: true });
  viewer.addEventListener('error', () => { notice.hidden = false; }, { once: true });
}

select.addEventListener('change', () => showAnimal(select.value));
showAnimal(select.value);
