interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'Dr Servizi',
    description:
      'A clear, focused website for a local service business, presenting its offerings and helping prospective customers find the information they need to get in touch.',
    imgSrc: '/static/images/dr-servizi.png',
    href: 'https://servizidr.it',
  },
  {
    title: 'Gio Pitture',
    description:
      'A Next.js website integrated with DatoCMS, giving the site owner an easy way to update services and add project photos without changing code.',
    imgSrc: '/static/images/gio-pitture.png',
    href: 'https://giopitture.it',
  },
]

export default projectsData
