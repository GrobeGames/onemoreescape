// Generated from tools/invites.json by build.py. Share the public URL only on the released site.
(() => {
  const rooms = [
  {
    "key": "rail",
    "slug": "blackpine",
    "title": "Last Train from Blackpine",
    "question": "Can we catch the last train?",
    "note": "The signal’s dark and there’s a train coming. Want to figure this one out with me?"
  },
  {
    "key": "summer",
    "slug": "summer-1988",
    "title": "Summer 1988",
    "question": "Can we save movie night?",
    "note": "I’ll bring the popcorn. Can you get the TV working before the midnight premiere?"
  },
  {
    "key": "river",
    "slug": "river",
    "title": "When the River Goes Quiet",
    "question": "Who’s up at the lookout?",
    "note": "There’s a light across the valley. I’ll take the canoe if you bring the map."
  },
  {
    "key": "tide",
    "slug": "captains-last-tide",
    "title": "The Captain’s Last Tide",
    "question": "Can we beat the tide?",
    "note": "The captain left us a treasure map. How do you feel about getting your feet wet?"
  },
  {
    "key": "house",
    "slug": "midnight-portrait",
    "title": "The Midnight Portrait",
    "question": "Who’s missing from the portrait?",
    "note": "The ghosts are ready for their family photo. Help me round up the stragglers?"
  },
  {
    "key": "hotel",
    "slug": "thirteenth-chime",
    "title": "The Thirteenth Chime",
    "question": "Which guest is lying?",
    "note": "I’ll check the clock. You take the alibis. Think we can find the missing jewel?"
  }
];
  const dialog = document.querySelector('#crew');
  const get = selector => dialog.querySelector(selector);
  const preview = document.documentElement.hasAttribute('data-review');
  const base = document.currentScript.src;
  const local = path => new URL(path, base).href;
  const native = typeof navigator.share === 'function';
  const send = get('#send-crew');
  const feedback = get('#crew-feedback');
  const manual = get('#crew-manual');
  const picture = get('#crew-card');
  const link = get('#guest-view');
  const save = get('#save-card');
  let selected, invite, version = 0;
  const reviewNotice = 'Private preview · Sharing is simulated. Open as guest to try the link.';
  if (!native && !preview) send.querySelector('span').textContent = 'Copy invite';

  function choose(position) {
    ++version;
    selected = (position + rooms.length) % rooms.length;
    const {key, slug, title, question, note} = rooms[selected];
    const path = 'invite/' + slug + '/';
    invite = {
      title: title + ' | One More Escape',
      text: note + ' Try the free locker puzzle now. The game arrives in early 2027.',
      url: 'https://onemoreescape.com/' + path
    };
    picture.src = local('media/invites/' + key + '.jpg');
    picture.alt = 'Game night invitation for ' + title + '. ' + question;
    get('#crew-code').textContent = 'OME · ' + key.toUpperCase();
    get('#crew-note').textContent = note;
    link.href = local(path + (preview ? 'index.html' : ''));
    save.href = picture.src;
    save.download = 'One-More-Escape-' + slug + '.jpg';
    feedback.textContent = preview ? reviewNotice : '';
    manual.hidden = true;
    manual.value = '';
  }
  for (const button of document.querySelectorAll('[data-crew]')) {
    button.hidden = false;
    button.onclick = () => {
      const room = button.closest('#storyview')?.dataset.room || button.dataset.crew;
      choose(Math.max(0,rooms.findIndex(r => r.key === room)));
      dialog.showModal();
      dialog.scrollTop = 0;
      dialog.dispatchEvent(new Event('crewchange'));
    };
  }
  for (const button of dialog.querySelectorAll('[data-step]')) {
    button.onclick = () => choose(selected + Number(button.dataset.step));
  }
  dialog.addEventListener('keydown', e => {
    if (e.target === manual) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      choose(selected + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.onclick = e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  };
  dialog.onclose = () => { ++version; dialog.dispatchEvent(new Event('crewchange')); };

  async function copy(text, success) {
    const current = version;
    try {
      await navigator.clipboard.writeText(text);
      if (current === version) feedback.textContent = success;
    } catch {
      if (current !== version) return;
      manual.value = text;
      manual.hidden = false;
      manual.focus();
      manual.select();
      feedback.textContent = 'Select and copy the text below.';
    }
  }
  function simulate(text) {
    manual.hidden = false;
    manual.value = text;
    manual.scrollIntoView({block:'nearest'});
    feedback.textContent = 'Preview only · Nothing sent or copied. This link goes live after publication.';
  }
  get('#copy-crew').onclick = () => preview ? simulate(invite.url) : copy(invite.url,'Room link copied.');
  send.onclick = async () => {
    const message = [invite.title,invite.text,invite.url].join('\n');
    if (preview) return simulate(message);
    if (!native) return copy(message,'Invitation and room link copied.');
    const current = version;
    try {
      await navigator.share(invite);
    } catch (error) {
      if (current !== version || error.name === 'AbortError') return;
      feedback.textContent = 'Sharing unavailable. Copy the link or save the card instead.';
    }
  };
  const key = location.hash.match(/^#invite-([a-z]+)$/)?.[1];
  const start = rooms.findIndex(r => r.key === key);
  if (start >= 0) {
    choose(start);
    dialog.showModal();
    dialog.dispatchEvent(new Event('crewchange'));
  }
})();
