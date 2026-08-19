/* DARK CREDENTIAL ARCHIVE - record selection, links, and reveal animations */
document.addEventListener('DOMContentLoaded', () => {
  const vault = document.querySelector('.credential-vault');
  if (!vault) return;
  const records = {
    digiskills: { index: '01 / 04', issuer: 'DIGISKILLS PAKISTAN', image: 'certificates/Digiskill-AI.png', alt: 'DigiSkills Artificial Intelligence Using Python certificate awarded to Areeba Noor', code: 'CERT. ID / 78YPX8NMK', url: 'https://digiskills.pk/verify' },
    specialization: { index: '02 / 04', issuer: 'COURSERA / SPECIALIZATION', image: 'certificates/GoogleAIEssential.png', alt: 'Coursera specialization certificate', code: 'PUBLIC CREDENTIAL / COURSERA', url: 'https://www.coursera.org/account/accomplishments/specialization/DBNS2MVLU3Y3' },
    course: { index: '03 / 04', issuer: 'COURSERA / COURSE', image: 'certificates/MicrosoftNetworking.png', alt: 'Coursera course certificate', code: 'PUBLIC CREDENTIAL / COURSERA', url: 'https://www.coursera.org/account/accomplishments/verify/TTFPPHGLN0DM' },
    decode: { index: '04 / 04', issuer: 'DECODE LABS / VERIFIED', image: 'certificates/DecodsLab.png', alt: 'Decode Labs certificate', code: 'CERTIFICATE RECORD / DECODE LABS', url: 'https://www.decodelabs.tech/certificate?email=areebanoor5687%40gmail.com' }
  };
  const preview = vault.querySelector('.credential-vault__preview');
  const image = vault.querySelector('.cv-preview-image');
  const index = vault.querySelector('.cv-preview-index');
  const issuer = vault.querySelector('.cv-preview-issuer');
  const code = vault.querySelector('.cv-preview-code');
  const link = vault.querySelector('.cv-preview-link');
  const open = vault.querySelector('.credential-vault__open');
  const buttons = [...vault.querySelectorAll('.cv-record')];
  const select = key => {
    const record = records[key];
    preview.classList.add('is-changing');
    window.setTimeout(() => {
      index.textContent = record.index; issuer.textContent = record.issuer; code.textContent = record.code; link.href = record.url; open.href = record.url;
      image.src = record.image; image.alt = record.alt;
      preview.classList.remove('is-changing');
    }, 165);
    buttons.forEach(button => { const active = button.dataset.key === key; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', active); });
  };
  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.key)));
  const observer = new IntersectionObserver((entries, current) => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); current.unobserve(entry.target); } }), { threshold: .12 });
  
});
