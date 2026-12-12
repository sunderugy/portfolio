const overview = document.querySelector('.overview');
const about = document.querySelector('#about');
const projects = Array.from(document.querySelectorAll('.project'));
const links = document.querySelectorAll('.rail-link');

function renderCase({ moveFocus = false } = {}) {
  const id = window.location.hash.slice(1);
  const selected = projects.find(project => project.id === id);

  if (selected) {
    document.body.dataset.case = selected.id;
  } else {
    delete document.body.dataset.case;
  }

  overview.hidden = Boolean(selected);
  about.hidden = Boolean(selected);
  for (const project of projects) {
    project.hidden = Boolean(selected && project !== selected);
  }
  for (const link of links) {
    if (selected && link.hash.slice(1) === selected.id) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }

  if (selected) {
    if (moveFocus) selected.querySelector('h2').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  } else if (moveFocus && id) {
    document.getElementById(id)?.scrollIntoView();
  }
}

renderCase();
window.addEventListener('hashchange', () => renderCase({ moveFocus: true }));
