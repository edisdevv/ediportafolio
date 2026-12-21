// ✏️ Edita SOLO este archivo. Todo lo que dice '' o [] aparece como "por completar" en la página.
export const profile = {
  name: 'Alonso Lagos',
  age: 16,
  city: 'Concepción, Chile', // ⚠️ confirma
  footer: '</> hecho con código y a las 4 am',

  // ---- PERFIL ----
  bio: ['Cinturón azul BJJ', 'Activo programando'], // lista con puntitos
  photo: '/foto.jpg',
  course: '3ro medio',
  fields: ['Desarrollo Web', 'Desarrollo de software'],
  learning: 'Frameworks como CSS, React y más',
  skills: ['Inglés B1-B2'],

  // ---- PROYECTOS ----
  // logo: archivo dentro de /public (opcional). url/repo: deja '' si no aplica.
  projects: [
    {
      name: 'LagOS',
      logo: '/lagos-logo.png',
      description: 'App gratuita y de código abierto para Windows: desactiva servicios innecesarios, ajusta la privacidad y libera espacio, con copia de seguridad.',
      tech: ['C#', '.NET', 'WPF'],
      url: 'https://lagos-web.vercel.app',
      repo: 'https://github.com/edisdevv/WindowsOptimizer',
    },
  ],

  // ---- REDES (deja '' las que no uses) ----
  socials: {
    github: 'https://github.com/edisdevv',
    linkedin: 'https://www.linkedin.com/in/edison-lagos-a98694390/',
    instagram: 'https://instagram.com/edisonlagoss',
    x: '',
    tryhackme: '',
    email: 'edisdevv@gmail.com',
  },
};
