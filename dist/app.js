const datasets = [
  { name: 'Car Owners', category: 'Automotive', icon: '◈', description: 'Explore vehicle ownership trends by make, model year, and region.', fields: 'Vehicle make, model year, region, owner counts' },
  { name: 'B2B Business Directory', category: 'B2B', icon: '▤', description: 'Find businesses by their sector, size, and location for sales research.', fields: 'Business name, industry, company size, website' },
  { name: 'B2C Consumer Segments', category: 'B2C', icon: '◉', description: 'Compare consumer market segments by region and shopping interests.', fields: 'Region, interest category, audience size, spending band' },
  { name: 'Restaurant Directory', category: 'Food & hospitality', icon: '▦', description: 'Explore restaurants, cafes, and chains by location and cuisine.', fields: 'Restaurant name, cuisine, city, website' },
  { name: 'Company Directory', category: 'B2B', icon: '▤', description: 'Build a list of target companies by sector, location, or company size.', fields: 'Company name, industry, website, location' },
  { name: 'Finance & Insurance Directory', category: 'Finance', icon: '▥', description: 'Find financial services firms, lenders, and insurers by business type and location.', fields: 'Firm name, service category, city, website' },
  { name: 'Industry Directory', category: 'B2B', icon: '▦', description: 'Research businesses within a specific industry or compare adjacent sectors.', fields: 'Company name, sector, subsector, website' },
  { name: 'Regional Business Directory', category: 'B2B', icon: '⌖', description: 'Explore companies in the cities, states, or regions you plan to serve.', fields: 'Company name, city, region, industry' },
  { name: 'Dealers & Service Centers', category: 'Automotive', icon: '◈', description: 'Explore vehicle dealers, repair shops, and service centers across markets.', fields: 'Business name, service type, city, website' },
  { name: 'Hotels & Travel Directory', category: 'Food & hospitality', icon: '▦', description: 'Identify hotels, tour operators, and travel agencies by market and business type.', fields: 'Business name, property or service type, city, website' },
  { name: 'Retail & E-commerce Directory', category: 'Retail', icon: '▣', description: 'Compare store and e-commerce businesses by product category and region.', fields: 'Business name, product category, sales channel, website' },
  { name: 'Real Estate Directory', category: 'Property & construction', icon: '⌂', description: 'Explore property agencies, developers, and commercial real estate firms.', fields: 'Company name, property type, city, website' },
  { name: 'Construction Directory', category: 'Property & construction', icon: '⌂', description: 'Find building contractors, engineering firms, and construction suppliers.', fields: 'Company name, specialty, service area, website' },
  { name: 'Healthcare Business Directory', category: 'Healthcare', icon: '✚', description: 'Find clinics, laboratories, and healthcare service providers by specialty and city.', fields: 'Organization name, specialty, city, website' },
  { name: 'Education Directory', category: 'Education', icon: '▤', description: 'Explore schools, colleges, and training providers by program type and region.', fields: 'Institution name, institution type, city, website' },
  { name: 'Manufacturing & Logistics Directory', category: 'Industrial', icon: '▦', description: 'Identify manufacturers, distributors, and logistics firms by specialty.', fields: 'Company name, products or services, region, website' }
];

const filters = document.querySelector('#filters');
const cards = document.querySelector('#cards');
const form = document.querySelector('#quote');

if (cards) {
  function render(entries) {
    cards.innerHTML = entries.map(entry => `
      <article class="card">
        <div class="card-head"><span class="card-icon" aria-hidden="true">${entry.icon}</span><span class="category">${entry.category}</span></div>
        <h3>${entry.name}</h3>
        <p>${entry.description}</p>
        <div class="fields-info"><strong>Example fields</strong><br>${entry.fields}</div>
        <a class="button outline" href="contact.html?dataset=${encodeURIComponent(entry.name)}">Request pricing</a>
      </article>`).join('');
  }

  if (filters) {
    for (const category of ['All datasets', ...new Set(datasets.map(entry => entry.category))]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = category;
      button.setAttribute('aria-pressed', String(category === 'All datasets'));
      button.addEventListener('click', () => {
        for (const filter of filters.children) filter.setAttribute('aria-pressed', String(filter === button));
        render(category === 'All datasets' ? datasets : datasets.filter(entry => entry.category === category));
      });
      filters.append(button);
    }

    render(datasets);
  } else {
    const featured = cards.dataset.featured.split('|');
    render(datasets.filter(entry => featured.includes(entry.name)));
  }
}

if (form) {
  const dataset = document.querySelector('#dataset');
  const names = [...datasets.map(entry => entry.name), 'Custom dataset'];
  for (const name of names) dataset.add(new Option(name, name));

  const selected = new URLSearchParams(window.location.search).get('dataset');
  if (names.includes(selected)) dataset.value = selected;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const message = [
      'Hello Authentic Business Promotional Services, I would like a dataset quote.',
      '',
      `Name: ${fields.get('name')}`,
      `Work email: ${fields.get('email')}`,
      `Dataset: ${fields.get('dataset')}`,
      '',
      'Requirements',
      fields.get('needs')
    ].join('\n');
    const url = new URL(document.querySelector('#whatsapp-chat').href);
    url.searchParams.set('text', message);
    window.location.assign(url.href);
  });
}
