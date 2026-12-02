// Both the chapter cast and dialogue use the same character identity.
const profileKey = value => value.toLowerCase().replace(/[’‘]/g, "'").trim();
const profileSlug = name => profileKey(name).replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const originalCastArt = new Map([...window.NEW_ROSTER, ...window.ROSTER].map(row => [row[0], row]));
const characterProfiles = new Map();
const profilesBySlug = new Map();

for (const [name, note] of Object.entries(PROFILE_NOTES)) {
  const old = originalCastArt.get(name) || [];
  const [image, credit] = PROFILE_ART[name] || old.slice(2);
  const profile = {
    ...note, name, slug: profileSlug(name), chapters: [], references: [], aliases: [],
    image: image && !image.startsWith('data:') ? image : '',
    credit: /^https?:\/\//.test(credit || '') ? credit : ''
  };
  characterProfiles.set(profileKey(name), profile);
  profilesBySlug.set(profile.slug, profile);
}
for (const [alias, name] of Object.entries(SPEAKER_ALIASES)) {
  const profile = characterProfiles.get(profileKey(name));
  if (profile && profileKey(name) !== profileKey(alias)) profile.aliases.push(alias);
}

function characterByName(name) {
  const key = profileKey(name);
  return characterProfiles.get(profileKey(SPEAKER_ALIASES[key] || key));
}

const sharedLines = {
  'cloud retainer and strange': ['Cloud Retainer', 'Strange'],
  'strange, doom and nahida': ['Strange', 'Doom', 'Nahida']
};

for (const chapter of window.CATALOG) {
  const number = chapter.number;
  const names = new Set();
  const add = name => {
    const profile = characterByName(name);
    if (profile) names.add(profile.name);
  };
  const listed = window.CHAPTER_CAST[number] || (number === 0 ? window.ROSTER.map(row => row[0]) : []);
  for (const name of listed) {
    if (name === 'Thor and Loki') { add('Thor'); add('Loki'); }
    else add(name);
  }
  const story = (window.ORIGINALS[number]?.text || '').split(/^(?:CHARACTER PROGRESSION|#{1,5}\s+\**(?:Next Chapter\b|End of (?:Chapter|Prologue)\b))/im)[0];
  for (const line of story.matchAll(/^\*\*([^*\n:]+?)(?::\*\*|\*\*:)[ \t]*["“‘']/gm)) {
    for (const name of sharedLines[profileKey(line[1])] || [line[1]]) add(name);
  }
  for (const [name, chapters] of Object.entries(PROFILE_MENTIONS)) {
    if (chapters.includes(number)) add(name);
  }
  window.CHAPTER_CAST[number] = [...names];
  for (const name of names) characterByName(name).chapters.push(number);
}
for (const [name, numbers] of Object.entries(PROFILE_REFERENCES)) {
  const profile = characterByName(name);
  if (profile) profile.references = numbers.filter(n => !profile.chapters.includes(n));
}
const alphabeticalProfiles = [...characterProfiles.values()].sort((a, b) => a.name.localeCompare(b.name, 'en'));

function profileHref(profile) { return '#character-' + profile.slug; }

function profileLink(profile, label) {
  return '<a class="profile-name-link" data-open-profile="' + esc(profile.slug) + '" href="' +
    profileHref(profile) + '">' + esc(label) + '</a>';
}

function speakerProfileLink(name) {
  const shared = sharedLines[profileKey(name)];
  if (shared) {
    return shared.map((part, index) => (index === 0 ? '' : index === shared.length - 1 ? ' and ' : ', ') +
      profileLink(characterByName(part), part)).join('');
  }
  const profile = characterByName(name);
  return profile ? profileLink(profile, name) : esc(name);
}

function profilePortrait(profile) {
  const initials = profile.name.replace(/^The /, '').split(/[\s/-]+/).filter(Boolean).slice(0, 2).map(s => s[0]).join('');
  const img = profile.image ? '<img data-profile-art loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="" src="' + esc(profile.image) + '">' : '';
  return '<span class="profile-portrait" aria-hidden="true"><span>' + esc(initials) + '</span>' + img + '</span>';
}

function profileCard(profile, inChapter = false) {
  const open = inChapter ? ' data-open-profile="' + profile.slug + '"' : '';
  return '<a class="profile-card" href="' + profileHref(profile) + '"' + open + '>' + profilePortrait(profile) +
    '<span class="profile-card-text"><strong>' + esc(profile.name) + '</strong><small>' + esc(profile.role) + '</small></span></a>';
}

function gallery(n) {
  const profiles = (window.CHAPTER_CAST[n] || []).map(characterByName).filter(Boolean);
  const references = alphabeticalProfiles.filter(profile => profile.references.includes(n));
  const mentions = references.length ? '<details class="profile-mentions"><summary>Also mentioned (' + references.length + ')</summary><div class="profile-grid">' + references.map(p => profileCard(p, true)).join('') + '</div></details>' : '';
  return '<section class="profiles-chapter"><div class="profiles-heading"><h2>' + esc(label(n)) +
    ' cast</h2><a href="#characters">All profiles</a></div><div class="profile-grid">' +
    profiles.map(profile => profileCard(profile, true)).join('') + '</div>' + mentions + '</section>';
}

function profileBody(profile, modal) {
  const chapters = profile.chapters.map(n => '<a href="#chapter-' + n + '">' + esc(label(n)) + '</a>').join('');
  return '<article class="profile-detail"><div class="profile-identity">' + profilePortrait(profile) +
    '<div><p class="profile-region">' + esc(profile.region) + '</p><h' + (modal ? '2 id="profile-modal-title"' : '1') + '>' +
    esc(profile.name) + '</h' + (modal ? '2' : '1') + '><p class="profile-role">' + esc(profile.role) + '</p></div></div>' +
    '<p class="profile-biography">' + esc(profile.about) + '</p>' +
    (chapters ? '<h3>In the chronicle</h3><nav class="profile-chapters" aria-label="Chapters featuring or referencing this character">' + chapters + '</nav>' : '') +
    (profile.references.length ? '<details class="profile-mentions"><summary>Also mentioned</summary><nav class="profile-chapters" aria-label="Other chapters mentioning this character">' + profile.references.map(n => '<a href="#chapter-' + n + '">' + esc(label(n)) + '</a>').join('') + '</nav></details>' : '') +
    '<div class="profile-foot">' + (modal ? '<a href="' + profileHref(profile) + '">Full profile</a>' : '<a href="#characters">All characters</a>') +
    (profile.image && profile.credit ? '<a href="' + esc(profile.credit) + '" target="_blank" rel="noopener noreferrer">Artwork source ↗</a>' : '') +
    '</div></article>';
}

function characterDirectory() {
  $('#main').innerHTML = '<section class="profiles-directory"><a class="meta" href="#home">Archive</a><h1>Character profiles</h1>' +
    '<label class="profile-search"><span>Find a character</span><input id="profile-search" type="search" placeholder="Name, alias, or region" autocomplete="off"></label>' +
    '<p id="profile-total" class="meta" role="status"></p><div class="profile-grid" id="profile-results"></div></section>';
  const field = $('#profile-search');
  function filter() {
    const query = profileKey(field.value);
    const matches = alphabeticalProfiles.filter(p => [p.name, p.role, p.region, ...p.aliases].some(s => profileKey(s).includes(query)));
    $('#profile-total').textContent = matches.length ? matches.length + (matches.length === 1 ? ' character' : ' characters') : 'No matching characters';
    $('#profile-results').innerHTML = matches.map(p => profileCard(p)).join('');
    bindImages();
  }
  field.oninput = filter;
  filter();
}

function renderProfileRoute() {
  const dialog = $('#profile-dialog');
  if (dialog.open) dialog.close();
  const hash = location.hash;
  if (hash === '#characters') { characterDirectory(); return true; }
  if (!hash.startsWith('#character-')) return false;
  const profile = profilesBySlug.get(hash.slice('#character-'.length));
  if (!profile) { characterDirectory(); return true; }
  $('#main').innerHTML = '<a class="meta" href="#characters">Character directory</a>' + profileBody(profile, false);
  bindImages();
  return true;
}

function bindProfileLinks() {
  const main = $('#main');
  // An ordinary link remains available for opening the full profile in a new tab.
  main.addEventListener('click', event => {
    const link = event.target.closest?.('[data-open-profile]');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const dialog = $('#profile-dialog');
    const profile = profilesBySlug.get(link.dataset.openProfile);
    if (!profile || typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    $('#profile-modal-body').innerHTML = profileBody(profile, true);
    for (const image of dialog.querySelectorAll('[data-profile-art]')) {
      image.addEventListener('error', () => image.remove(), { once: true });
      if (image.complete && !image.naturalWidth) image.remove();
    }
    dialog.showModal();
  });
  $('#profile-dialog').addEventListener('click', event => {
    if (event.target.closest?.('a[href^="#"]')) $('#profile-dialog').close();
  });
}
