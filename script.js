const planets = [
  { id: 'mercurio', name: 'Mercúrio', type: 'rochoso', typeLabel: 'Rochoso', order: '1º planeta', distance: '57,9 milhões km', diameter: '4.879 km', moons: '0', color: '#a8a49d', light: '#ded7c8', dark: '#625e69', description: 'O menor planeta do Sistema Solar e o mais próximo do Sol. Sua superfície é cheia de crateras.', fact: 'Um dia solar em Mercúrio dura cerca de 176 dias terrestres.' },
  { id: 'venus', name: 'Vênus', type: 'rochoso', typeLabel: 'Rochoso', order: '2º planeta', distance: '108,2 milhões km', diameter: '12.104 km', moons: '0', color: '#d39b59', light: '#f4d29b', dark: '#75484b', description: 'Um mundo coberto por nuvens espessas e muito quente, com uma atmosfera rica em dióxido de carbono.', fact: 'Vênus gira no sentido contrário ao da maioria dos planetas.' },
  { id: 'terra', name: 'Terra', type: 'rochoso', typeLabel: 'Rochoso', order: '3º planeta', distance: '149,6 milhões km', diameter: '12.742 km', moons: '1', color: '#368fbb', light: '#b6e0ee', dark: '#203c7a', description: 'Nosso planeta é coberto por oceanos e abriga uma enorme diversidade de vida conhecida.', fact: 'A Terra é o único planeta conhecido que possui vida.' },
  { id: 'marte', name: 'Marte', type: 'rochoso', typeLabel: 'Rochoso', order: '4º planeta', distance: '227,9 milhões km', diameter: '6.779 km', moons: '2', color: '#bd5d43', light: '#efb17b', dark: '#652d3d', description: 'Conhecido como planeta vermelho por causa dos minerais de ferro presentes em seu solo.', fact: 'Marte possui o maior vulcão conhecido do Sistema Solar, o Monte Olimpo.' },
  { id: 'jupiter', name: 'Júpiter', type: 'gigante-gasoso', typeLabel: 'Gigante gasoso', order: '5º planeta', distance: '778,5 milhões km', diameter: '139.820 km', moons: '95', color: '#c99368', light: '#eacaa2', dark: '#654b5e', description: 'O maior planeta do Sistema Solar, famoso por suas faixas de nuvens e pela Grande Mancha Vermelha.', fact: 'Júpiter é tão grande que caberiam mais de mil Terras dentro dele.' },
  { id: 'saturno', name: 'Saturno', type: 'gigante-gasoso', typeLabel: 'Gigante gasoso', order: '6º planeta', distance: '1,43 bilhão km', diameter: '116.460 km', moons: '146', color: '#d6ae76', light: '#f5dfac', dark: '#6f5a6e', ring: '#e9d39e', description: 'Um gigante gasoso reconhecido por seu sistema de anéis brilhantes feitos principalmente de gelo e rocha.', fact: 'Saturno tem a menor densidade média entre os planetas.' },
  { id: 'urano', name: 'Urano', type: 'gigante-gelado', typeLabel: 'Gigante gelado', order: '7º planeta', distance: '2,87 bilhões km', diameter: '50.724 km', moons: '28', color: '#8bd4d1', light: '#dcffff', dark: '#456fa0', ring: '#b8e4e0', description: 'Um gigante gelado azul-esverdeado que gira praticamente de lado em relação ao seu plano orbital.', fact: 'Seu eixo de rotação tem uma inclinação de aproximadamente 98 graus.' },
  { id: 'netuno', name: 'Netuno', type: 'gigante-gelado', typeLabel: 'Gigante gelado', order: '8º planeta', distance: '4,50 bilhões km', diameter: '49.244 km', moons: '16', color: '#4569c4', light: '#9fbaff', dark: '#1e285d', description: 'O planeta mais distante do Sol, com ventos extremamente velozes e uma atmosfera azul intensa.', fact: 'Netuno leva quase 165 anos terrestres para completar uma volta ao redor do Sol.' }
];

const grid = document.querySelector('#planet-grid');
const searchInput = document.querySelector('#search-input');
const typeFilter = document.querySelector('#type-filter');
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const dialog = document.querySelector('#planet-dialog');
const dialogContent = document.querySelector('#dialog-content');

function sphereTemplate(planet, extraClass = '') {
  const ringStyle = planet.ring ? ` style="--ring-color:${planet.ring}"` : '';
  return `<div class="planet-sphere ${planet.ring ? 'rings' : ''} ${extraClass}" style="--planet-size:${extraClass ? '145px' : '108px'};--planet-color:${planet.color};--ring-color:${planet.ring || 'transparent'}"${ringStyle}></div>`;
}

function cardTemplate(planet) {
  return `<article class="planet-card">
    <div class="planet-image" style="--planet-light:${planet.light};--planet-dark:${planet.dark}" role="img" aria-label="Ilustração do planeta ${planet.name}">${sphereTemplate(planet)}</div>
    <div class="planet-body">
      <div class="planet-meta"><span>${planet.order}</span><span>${planet.typeLabel}</span></div>
      <h3>${planet.name}</h3>
      <p>${planet.description}</p>
      <button class="details-button" type="button" data-id="${planet.id}">Ver detalhes →</button>
    </div>
  </article>`;
}

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase('pt-BR');
  const type = typeFilter.value;
  const filtered = planets.filter(planet => {
    const matchesQuery = !query || [planet.name, planet.description, planet.typeLabel, planet.order].some(value => value.toLocaleLowerCase('pt-BR').includes(query));
    return matchesQuery && (type === 'todos' || planet.type === type);
  });
  grid.innerHTML = filtered.map(cardTemplate).join('');
  emptyState.hidden = filtered.length > 0;
  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'planeta encontrado' : 'planetas encontrados'}`;
}

function showDetails(id) {
  const planet = planets.find(item => item.id === id);
  if (!planet) return;
  dialogContent.innerHTML = `<div class="dialog-image" style="--planet-light:${planet.light};--planet-dark:${planet.dark}">${sphereTemplate(planet, 'dialog-sphere')}</div>
    <div class="dialog-body"><span class="eyebrow">${planet.order} · ${planet.typeLabel}</span><h2>${planet.name}</h2><p>${planet.description}</p>
      <div class="dialog-facts"><div class="fact"><small>Distância média do Sol</small><strong>${planet.distance}</strong></div><div class="fact"><small>Diâmetro</small><strong>${planet.diameter}</strong></div><div class="fact"><small>Satélites naturais</small><strong>${planet.moons}</strong></div></div><p><strong>Curiosidade:</strong> ${planet.fact}</p></div>`;
  dialog.showModal();
}

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-id]');
  if (button) showDetails(button.dataset.id);
});
searchInput.addEventListener('input', render);
typeFilter.addEventListener('change', render);
document.querySelector('#clear-filters').addEventListener('click', () => { searchInput.value = ''; typeFilter.value = 'todos'; render(); });
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
render();
