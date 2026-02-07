window.addEventListener('load', () => {
  const btn = document.querySelector('#toggle1');
  const body = document.body;
  const favicon = document.getElementById('favicon');
  const logoImg = document.querySelector('header img');

  // Récupérer la préférence de l'utilisateur dans le local storage, s'il y en a une
  const preference = localStorage.getItem('preference');
  if (preference) {
    body.classList.add(preference);
    updateLogo(preference);
    updateFavicon(preference);
  } else {
    body.classList.add('dark'); // Ajout de la classe "dark" par défaut
    updateLogo('dark');
    updateFavicon('dark');
  }

  btn.addEventListener("click", () => {
    if (body.classList.contains('dark')) {
      body.classList.add('light');
      body.classList.remove('dark');
      updateLogo('light');
      updateFavicon('light');
      // Enregistrer la préférence de l'utilisateur dans le local storage
      localStorage.setItem('preference', 'light');
    } else if (body.classList.contains('light')) {
      body.classList.add('dark');
      body.classList.remove('light');
      updateLogo('dark');
      updateFavicon('dark');
      // Enregistrer la préférence de l'utilisateur dans le local storage
      localStorage.setItem('preference', 'dark');
    }
  });

  function updateLogo(theme) {
    logoImg.src = `Imgs/Logo/${theme}-logo-trans.png`;
  }

  function updateFavicon(theme) {
    favicon.href = `Imgs/Logo/${theme}-ico.ico`;
  }
});

let userInput = '';

window.addEventListener('keydown', function(event) {
  const key = event.key.toLowerCase();
  userInput += key;

  if (userInput === 'rick') {
    window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank');
    userInput = '';
  } else if (!'rick'.startsWith(userInput)) {
    userInput = '';
  }
});