const certificates = [
  {title:'Program Design and Evaluation',provider:'O.P. Jindal Global University',category:'policy',url:'https://www.coursera.org/account/accomplishments/verify/3ZN0VE1Z87C4',platform:'Coursera'},
  {title:'Making Public Policies Work: The Last-mile Delivery',provider:'Tata Institute of Social Sciences',category:'policy',url:'https://www.coursera.org/account/accomplishments/verify/XCWWCH15UI4X',platform:'Coursera'},
  {title:'Theories of Public Policy',provider:'O.P. Jindal Global University',category:'policy',url:'https://www.coursera.org/account/accomplishments/verify/L1MH289G90BC',platform:'Coursera'},
  {title:'Democratic Governance and Policymaking',provider:'O.P. Jindal Global University',category:'policy',url:'https://www.coursera.org/account/accomplishments/verify/TR3ROE6SNK3P',platform:'Coursera'},
  {title:'Ethics in Public Policy',provider:'O.P. Jindal Global University',category:'policy',url:'https://www.coursera.org/account/accomplishments/verify/3UT37H4VC6S4',platform:'Coursera'},
  {title:'Using Public Policy for Social Change',provider:'University of Michigan',category:'policy',url:'https://www.coursera.org/account/accomplishments/verify/S5EADPGN52G0',platform:'Coursera'},
  {title:'Law, Governance, and Public Policy',provider:'O.P. Jindal Global University',category:'policy',url:'https://www.coursera.org/account/accomplishments/verify/LW8R6LP9W88N',platform:'Coursera'},
  {title:'Innovation in Policing',provider:'The Open University · OpenLearn',category:'policy',url:'https://www.open.edu/openlearn/blocks/ocwstatement/statement.php?id=6969&user=4808118&f=1',platform:'OpenLearn'},
  {title:'Creating a Social Media Policy',provider:'Udemy',category:'policy',url:'https://www.udemy.com/certificate/UC-c83841d8-ea00-4fc3-b307-b5666b9f0c99/',platform:'Udemy'},
  {title:'Digital Governance',provider:'Erasmus University Rotterdam',category:'digital',url:'https://www.coursera.org/account/accomplishments/verify/K93PVN6SD967',platform:'Coursera'},
  {title:'Generative AI: Governance, Policy, and Emerging Regulation',provider:'University of Michigan',category:'digital',url:'https://www.coursera.org/account/accomplishments/verify/8XQDH9ZU1YTN',platform:'Coursera'},
  {title:'An Introduction to Public Leadership',provider:'The Open University · OpenLearn',category:'leadership',url:'https://www.open.edu/openlearn/blocks/ocwstatement/statement.php?id=3848&user=4808118&f=1',platform:'OpenLearn'},
  {title:'Collaborative Leadership in Voluntary Organisations',provider:'The Open University · OpenLearn',category:'leadership',url:'https://www.open.edu/openlearn/blocks/ocwstatement/statement.php?id=5904&user=4808118&f=1',platform:'OpenLearn'},
  {title:'The Importance of Interpersonal Skills',provider:'The Open University · OpenLearn',category:'leadership',url:'https://www.open.edu/openlearn/blocks/ocwstatement/statement.php?id=815&user=4808118&f=1',platform:'OpenLearn'},
  {title:'Introduction to Human Resources Management',provider:'Udemy',category:'leadership',url:'https://www.udemy.com/certificate/UC-33b8cd75-7e5f-44b5-90a3-b239d8578f77/',platform:'Udemy'},
  {title:'HR Analytics for Leaders: Making Smarter Workforce Decisions',provider:'Udemy',category:'leadership',url:'https://www.udemy.com/certificate/UC-965514dd-af8e-4e8d-9443-6b34ffe31cbd/',platform:'Udemy'},
  {title:'Project Management 101',provider:'Simplilearn',category:'leadership',url:'https://certificates.simplicdn.net/share/9724728_9999940_1768599046038.pdf',platform:'Simplilearn'},
  {title:'Research Methodologies in Strategy and Product Development',provider:'Udemy',category:'research',url:'https://www.udemy.com/certificate/UC-557b4927-d5df-4026-9f7e-602752bb6dcb/',platform:'Udemy'},
  {title:'Entrepreneurship and Business Research in Biomedical',provider:'Udemy',category:'research',url:'https://www.udemy.com/certificate/UC-9ef9ed9a-33d8-4ec9-8f7e-f1b1a94db797/',platform:'Udemy'},
  {title:'Fundamentals of Supply Chain Management',provider:'The Open University · OpenLearn',category:'sustainability',url:'https://www.open.edu/openlearn/blocks/ocwstatement/statement.php?id=18428&user=4808118&f=1',platform:'OpenLearn'},
  {title:'Environment: Treading Lightly on the Earth',provider:'The Open University · OpenLearn',category:'sustainability',url:'https://www.open.edu/openlearn/blocks/ocwstatement/statement.php?id=4864&user=4808118&f=1',platform:'OpenLearn'}
];

const categoryNames = {
  policy: 'Policy & governance', digital: 'Digital governance & AI',
  leadership: 'Leadership & management', research: 'Research & development',
  sustainability: 'Operations & sustainability'
};
const grid = document.getElementById('cert-grid');
const search = document.getElementById('cert-search');
let activeFilter = 'all';

function renderCertificates() {
  const query = search.value.trim().toLowerCase();
  const visible = certificates.filter(cert => {
    const matchesFilter = activeFilter === 'all' || cert.category === activeFilter;
    const matchesSearch = `${cert.title} ${cert.provider} ${cert.platform}`.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });
  grid.innerHTML = '';
  if (!visible.length) {
    grid.innerHTML = '<p class="cert-empty">No courses match your search. Try another keyword or category.</p>';
    return;
  }
  visible.forEach(cert => {
    const card = document.createElement('article');
    card.className = 'cert-card';
    const category = document.createElement('div');
    category.className = 'cert-category';
    category.textContent = categoryNames[cert.category];
    const title = document.createElement('h3');
    title.textContent = cert.title;
    const provider = document.createElement('p');
    provider.className = 'cert-provider';
    provider.textContent = cert.provider;
    const link = document.createElement('a');
    link.className = 'cert-link';
    link.href = cert.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.innerHTML = '<span>View credential</span><span aria-hidden="true">↗</span>';
    card.append(category, title, provider, link);
    grid.appendChild(card);
  });
}

document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-button').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.filter;
    renderCertificates();
  });
});
search.addEventListener('input', renderCertificates);
renderCertificates();

document.getElementById('year').textContent = new Date().getFullYear();
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !expanded);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));
