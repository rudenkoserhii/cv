import type { Profile } from '../types/profile';

import photo01Webp from '../img/hero/photo_01.webp';
import photo02Webp from '../img/hero/photo_02.webp';
import photo03Webp from '../img/hero/photo_03.webp';
import photo04Webp from '../img/hero/photo_04.webp';
import photo05Webp from '../img/hero/photo_05.webp';
import printPhoto from '../img/photo.jpg';

import betrbetaLogo from '../img/company_logos/betrbeta.png';
import zenbitLogo from '../img/company_logos/1553787313-71-zenbit.png';
import riaLogo from '../img/company_logos/autoria512.png';
import spendbaseLogo from '../img/company_logos/650b6d692fc28eb4749d83ac35b2138d.png';

import goitLogo from '../img/education/goit.png';
import diitLogo from '../img/education/diit.png';

import englishCertificate from '../img/certificates/english.png';
import goitCertificate from '../img/certificates/goit.png';
import zenbitCertificate from '../img/certificates/zenbit.png';

import instagramIcon from '../img/socials_icons/instagram.svg';
import twitterIcon from '../img/socials_icons/twitter.svg';
import facebookIcon from '../img/socials_icons/facebook.svg';
import linkedinIcon from '../img/socials_icons/linkedin.svg';
import githubIcon from '../img/socials_icons/github.svg';

import communicationIcon from '../img/skills/soft/communication.svg';
import leadershipIcon from '../img/skills/soft/leadership.svg';
import adaptabilityIcon from '../img/skills/soft/adaptability.svg';
import problemSolvingIcon from '../img/skills/soft/problemSolving.svg';
import creativityIcon from '../img/skills/soft/creativity.svg';
import workEthicIcon from '../img/skills/soft/workEthic.svg';
import timeManagementIcon from '../img/skills/soft/timeManagement.svg';
import teamworkIcon from '../img/skills/soft/teamwork.svg';

// import htmlIcon from '../img/skills/tech/html.png';
// import cssIcon from '../img/skills/tech/css.png';
// import scssIcon from '../img/skills/tech/scss.png';
// import bemIcon from '../img/skills/tech/bem.png';
import jsIcon from '../img/skills/tech/js.png';
// import reactIcon from '../img/skills/tech/react.png';
import nodeIcon from '../img/skills/tech/node.png';
// import githubSkillIcon from '../img/skills/tech/github.png';
// import bootstrapIcon from '../img/skills/tech/bootstrap.png';
// import mongooseIcon from '../img/skills/tech/mongoose.png';
// import mongodbIcon from '../img/skills/tech/mongodb.png';
// import firebaseIcon from '../img/skills/tech/firebase.png';
// import gimpIcon from '../img/skills/tech/gimp.png';
// import inkscapeIcon from '../img/skills/tech/inkscape.png';
// import jiraIcon from '../img/skills/tech/jira.png';
// import trelloIcon from '../img/skills/tech/trello.png';
// import reduxIcon from '../img/skills/tech/redux.png';
// import googleAppsScriptIcon from '../img/skills/tech/googleappsscript.png';
import typescriptIcon from '../img/skills/tech/typescript.png';
// import nextjsIcon from '../img/skills/tech/nextjs.png';
// import mysqlIcon from '../img/skills/tech/mysql.png';
// import socketIcon from '../img/skills/tech/socket.png';
// import reactPdfIcon from '../img/skills/tech/reactpdf.png';
// import quillIcon from '../img/skills/tech/quill.png';
// import muiIcon from '../img/skills/tech/mui.png';
// import tailwindIcon from '../img/skills/tech/tailwind.png';
// import chakraIcon from '../img/skills/tech/chakra.png';
// import i18nIcon from '../img/skills/tech/i18n.png';
// import pwaIcon from '../img/skills/tech/pwa.png';
// import formikIcon from '../img/skills/tech/formik.png';
// import pinoIcon from '../img/skills/tech/pino.png';
// import mixpanelIcon from '../img/skills/tech/mixpanel.png';
// import openaiIcon from '../img/skills/tech/openai.png';
// import cypressIcon from '../img/skills/tech/cypress.png';
// import k6Icon from '../img/skills/tech/k6.png';
// import puppeteerIcon from '../img/skills/tech/puppeteer.png';
import nestjsIcon from '../img/skills/tech/nestjs.png';
import postgresIcon from '../img/skills/tech/postgres.png';
// import swaggerIcon from '../img/skills/tech/swagger.png';
import goIcon from '../img/skills/tech/go.svg';
import redisIcon from '../img/skills/tech/redis.svg';
import kafkaIcon from '../img/skills/tech/kafka.svg';
import temporalIcon from '../img/skills/tech/temporal.svg';
import grpcIcon from '../img/skills/tech/grpc.svg';
import kubernetesIcon from '../img/skills/tech/kubernetes.svg';
import argocdIcon from '../img/skills/tech/argocd.svg';

import previewIcecream from '../img/portfolios/preview_icecream.jpg';
import previewFilmoteka from '../img/portfolios/preview_filmoteka.jpg';
import previewAnimalWelfare from '../img/portfolios/preview_animal_welfare.jpg';
import previewResume from '../img/portfolios/preview_resume.jpg';
import previewBytegraphy from '../img/portfolios/preview_bytegraphy.jpg';
import previewKanban from '../img/portfolios/preview_kanban.jpg';
import previewPetShop from '../img/portfolios/preview_pet_shop.jpg';
import previewTweets from '../img/portfolios/preview_tweets.jpg';
import previewRealEstate from '../img/portfolios/preview_real_estate.jpg';
import previewWebstudio from '../img/portfolios/preview_webstudio.jpg';
import previewAbyss from '../img/portfolios/preview_abyss.jpg';
import previewZenbit from '../img/portfolios/preview_zenbit.jpg';
import previewValueswap from '../img/portfolios/preview_valueswap.png';
import previewCalendate from '../img/portfolios/preview_calendate.png';

export const profile: Profile = {
  nameKey: 'brand.name',
  roleKey: 'brand.roleShort',
  email: 'rudenko.serhii.v@gmail.com',
  phone: '+380504521144',
  heroPortraits: [
    photo01Webp,
    photo02Webp,
    photo03Webp,
    photo04Webp,
    photo05Webp,
  ],
  printPhoto,
  aboutKeys: ['about.p1', 'about.p2', 'about.p3'],
  socials: [
    {
      id: 'instagram',
      name: 'Instagram',
      url: 'https://www.instagram.com/rudenko.sergey.v/',
      icon: instagramIcon,
    },
    {
      id: 'facebook',
      name: 'Facebook',
      url: 'https://www.facebook.com/profile.php?id=100005434448335',
      icon: facebookIcon,
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/serhii-rudenko-559a0215b/',
      icon: linkedinIcon,
    },
    {
      id: 'twitter',
      name: 'X (Twitter)',
      url: 'https://twitter.com/SerhiiRudenkoV/',
      icon: twitterIcon,
    },
    {
      id: 'github',
      name: 'GitHub',
      url: 'https://github.com/rudenkoserhii',
      icon: githubIcon,
    },
  ],
  education: [
    {
      id: 'diit',
      nameKey: 'education.diit.name',
      specialityKey: 'education.diit.speciality',
      countryKey: 'places.ukraine',
      cityKey: 'places.dnipro',
      dateStartKey: 'dates.sep1998',
      dateEndKey: 'dates.may2003',
      logo: diitLogo,
    },
    {
      id: 'goit',
      nameKey: 'education.goit.name',
      specialityKey: 'education.goit.speciality',
      countryKey: 'places.ukraine',
      cityKey: 'places.dnipro',
      dateStartKey: 'dates.apr2022',
      dateEndKey: 'dates.mar2023',
      logo: goitLogo,
    },
  ],
  certificates: [
    {
      id: 'efset',
      nameKey: 'certificates.efset',
      preview: englishCertificate,
      link: 'https://www.efset.org/cert/6TpVdk',
    },
    {
      id: 'zenbit',
      nameKey: 'certificates.zenbit',
      preview: zenbitCertificate,
      link: 'https://drive.google.com/file/d/1yM8uqw-VdU1lVebs0fQsjK5NUDw4T-tY/view?usp=sharing',
    },
    {
      id: 'goit',
      nameKey: 'certificates.goit',
      preview: goitCertificate,
      link: 'https://drive.google.com/file/d/19QUbALg8VER5ZbpF_pwblIn1xDqOdcXr/view?usp=sharing',
    },
  ],
  jobs: [
    {
      id: 'betrbeta',
      companyKey: 'companies.betrbeta',
      companyName: 'betrbeta',
      positionKey: 'experience.betrbeta.position',
      employmentTypeKey: 'employmentTypes.internship',
      dateStartKey: 'dates.sep2023',
      dateEndKey: 'dates.nov2023',
      cityKey: 'places.remote',
      countryKey: 'places.singapore',
      responsibilitiesKeys: [
        'experience.betrbeta.r1',
        'experience.betrbeta.r2',
        'experience.betrbeta.r3',
      ],
      logo: betrbetaLogo,
    },
    {
      id: 'zenbit',
      companyKey: 'companies.zenbit',
      companyName: 'zenbit',
      positionKey: 'experience.zenbit.position',
      employmentTypeKey: 'employmentTypes.internship',
      dateStartKey: 'dates.dec2023',
      dateEndKey: 'dates.feb2024',
      cityKey: 'places.remote',
      countryKey: 'places.poland',
      responsibilitiesKeys: [
        'experience.zenbit.r1',
        'experience.zenbit.r2',
        'experience.zenbit.r3',
        'experience.zenbit.r4',
        'experience.zenbit.r5',
      ],
      logo: zenbitLogo,
    },
    {
      id: 'ria',
      companyKey: 'companies.ria',
      companyName: 'ria',
      positionKey: 'experience.ria.position',
      employmentTypeKey: 'employmentTypes.fullTime',
      dateStartKey: 'dates.apr2024',
      dateEndKey: 'dates.dec2024',
      cityKey: 'places.remote',
      countryKey: 'places.ukraine',
      responsibilitiesKeys: [
        'experience.ria.r1',
        'experience.ria.r2',
        'experience.ria.r3',
        'experience.ria.r4',
      ],
      logo: riaLogo,
      initials: 'RIA',
    },
    {
      id: 'spendbase',
      companyKey: 'companies.spendbase',
      companyName: 'spendbase',
      positionKey: 'experience.spendbase.position',
      employmentTypeKey: 'employmentTypes.fullTime',
      dateStartKey: 'dates.jan2025',
      dateEndKey: 'dates.now',
      cityKey: 'places.remote',
      countryKey: 'places.ukraine',
      responsibilitiesKeys: [
        'experience.spendbase.r1',
        'experience.spendbase.r2',
      ],
      logo: spendbaseLogo,
      initials: 'SB',
    },
  ],
  recommendations: [
    {
      id: 'volodymyr',
      author: 'Volodymyr Chudack',
      roleKey: 'recommendations.volodymyr.role',
      dateKey: 'recommendations.volodymyr.date',
      quoteKey: 'recommendations.volodymyr.quote',
    },
    {
      id: 'kateryna',
      author: 'Kateryna Liubinchak',
      roleKey: 'recommendations.kateryna.role',
      dateKey: 'recommendations.kateryna.date',
      quoteKey: 'recommendations.kateryna.quote',
    },
    {
      id: 'nadiia',
      author: 'Nadiia Yarema',
      roleKey: 'recommendations.nadiia.role',
      dateKey: 'recommendations.nadiia.date',
      quoteKey: 'recommendations.nadiia.quote',
    },
  ],
  portfolios: [
    {
      id: 'calendate',
      name: 'CalenDate',
      url: 'https://calendate-three.vercel.app',
      preview: previewCalendate,
      tech: [
        'TypeScript',
        'HTML',
        'React',
        'Redux',
        'RTK Query',
        'Redux-Persist',
        'Styled-Components',
        'Swagger',
        'Node.js',
        'NestJS',
        'MySQL',
        'Render',
        'Vercel',
        'REST API',
      ],
      production: 'individual',
    },
    {
      id: 'valueswap',
      name: 'Value Swap',
      url: 'https://test-valueswap.vercel.app/',
      preview: previewValueswap,
      tech: [
        'HTML',
        'SASS',
        'React',
        'Next.js',
        'Axios',
        'Tailwind CSS',
        'Zustand',
        'RainbowKit',
        'Wagmi',
        'Vercel',
        'REST API',
      ],
      production: 'individual',
    },
    {
      id: 'city-buildings',
      name: 'City Buildings',
      url: 'https://symphonious-yeot-829608.netlify.app/',
      preview: previewZenbit,
      tech: [
        'HTML',
        'SASS',
        'React',
        'Redux',
        'RTK Query',
        'Redux-Persist',
        'Axios',
        'Styled-Components',
        'Swagger',
        'Node.js',
        'NestJS',
        'PostgreSQL',
        'Render',
        'Netlify',
        'REST API',
      ],
      production: 'individual',
    },
    {
      id: 'category-tree',
      name: 'Category Tree',
      url: 'https://rudenkoserhii.github.io/test-abyss/',
      preview: previewAbyss,
      tech: ['HTML', 'SASS', 'React', 'TypeScript', 'Styled-Components'],
      production: 'individual',
    },
    {
      id: 'animal-welfare',
      name: 'Animal Welfare',
      url: 'https://StudentVlad5.github.io/animal-welfare-network/',
      preview: previewAnimalWelfare,
      tech: [
        'HTML',
        'SASS',
        'React',
        'Redux',
        'RTK Query',
        'Redux-Persist',
        'Axios',
        'Styled-Components',
        'Formik',
        'i18n',
        'Swagger',
        'Node.js',
        'Express',
        'Mongoose',
        'Cloudinary',
        'Google Maps API',
      ],
      production: 'team',
    },
    {
      id: 'pet-shop',
      name: 'Pet Shop',
      url: 'https://heorgii.github.io/Pet_Support_Project/',
      preview: previewPetShop,
      tech: [
        'HTML',
        'SASS',
        'React',
        'Redux',
        'RTK Query',
        'Redux-Persist',
        'Axios',
        'Styled-Components',
        'Formik',
        'Swagger',
        'Node.js',
        'Express',
        'Mongoose',
        'Cloudinary',
        'Google Maps API',
      ],
      production: 'team',
    },
    {
      id: 'kanban-github',
      name: 'Kanban GitHub',
      url: 'https://rudenkoserhii.github.io/test-incode/',
      preview: previewKanban,
      tech: [
        'HTML',
        'SASS',
        'React',
        'Redux',
        'Redux-Persist',
        'Axios',
        'Styled-Components',
        'Bootstrap',
        'React-DnD',
      ],
      production: 'individual',
    },
    {
      id: 'resume',
      name: 'Resume',
      url: 'https://rudenkoserhii.github.io/cv/',
      preview: previewResume,
      tech: [
        'Vite',
        'TypeScript',
        'React',
        'Tailwind CSS',
        'i18next',
        'Vitest',
        'Playwright',
      ],
      production: 'individual',
    },
    {
      id: 'filmoteka',
      name: 'Filmoteka',
      url: 'https://juliagolban.github.io/Filmoteka_JS/',
      preview: previewFilmoteka,
      tech: [
        'HTML',
        'SASS',
        'JavaScript',
        'Parcel',
        'Axios',
        'Firebase',
        'REST API',
      ],
      production: 'team',
    },
    {
      id: 'tweets',
      name: 'Tweets',
      url: 'https://rudenkoserhii.github.io/test_goit/',
      preview: previewTweets,
      tech: ['HTML', 'SASS', 'React', 'Axios', 'Styled-Components'],
      production: 'individual',
    },
    {
      id: 'bytegraphy',
      name: 'ByteGraphy',
      url: 'https://rudenkoserhii.github.io/Test_ByteCloud_Technologies/',
      preview: previewBytegraphy,
      tech: ['HTML', 'CSS', 'Vanilla JS'],
      production: 'individual',
    },
    {
      id: 'real-estate',
      name: 'Real Estate',
      url: 'https://rudenkoserhii.github.io/test-RemotEmployees/',
      preview: previewRealEstate,
      tech: ['HTML', 'SASS', 'Vanilla JS'],
      production: 'individual',
    },
    {
      id: 'ice-cream',
      name: 'Ice-Cream',
      url: 'https://hresko.github.io/Ice-Cream/',
      preview: previewIcecream,
      tech: ['HTML', 'SASS', 'JavaScript', 'Parcel'],
      production: 'team',
    },
    {
      id: 'webstudio',
      name: 'Webstudio',
      url: 'https://rudenkoserhii.github.io/goit-markup-hw-08/',
      preview: previewWebstudio,
      tech: ['HTML', 'SASS', 'Vanilla JS'],
      production: 'individual',
    },
  ],
  skills: {
    tech: [
      { id: 'typescript', name: 'TypeScript', icon: typescriptIcon },
      { id: 'javascript', name: 'JavaScript', icon: jsIcon },
      { id: 'node', name: 'Node.js', icon: nodeIcon },
      { id: 'nestjs', name: 'NestJS', icon: nestjsIcon },
      { id: 'postgresql', name: 'PostgreSQL', icon: postgresIcon },
      { id: 'go', name: 'Go', icon: goIcon },
      { id: 'redis', name: 'Redis', icon: redisIcon },
      { id: 'kafka', name: 'Apache Kafka', icon: kafkaIcon },
      { id: 'temporal', name: 'Temporal', icon: temporalIcon },
      { id: 'grpc', name: 'gRPC', icon: grpcIcon },
      { id: 'kubernetes', name: 'Kubernetes', icon: kubernetesIcon },
      { id: 'argocd', name: 'Argo CD', icon: argocdIcon },
    ],
    soft: [
      {
        id: 'communication',
        name: 'Communication',
        nameKey: 'softSkills.communication',
        icon: communicationIcon,
      },
      {
        id: 'leadership',
        name: 'Leadership',
        nameKey: 'softSkills.leadership',
        icon: leadershipIcon,
      },
      {
        id: 'adaptability',
        name: 'Adaptability',
        nameKey: 'softSkills.adaptability',
        icon: adaptabilityIcon,
      },
      {
        id: 'problem-solving',
        name: 'Problem Solving',
        nameKey: 'softSkills.problemSolving',
        icon: problemSolvingIcon,
      },
      {
        id: 'creativity',
        name: 'Creativity',
        nameKey: 'softSkills.creativity',
        icon: creativityIcon,
      },
      {
        id: 'work-ethic',
        name: 'Work Ethic',
        nameKey: 'softSkills.workEthic',
        icon: workEthicIcon,
      },
      {
        id: 'time-management',
        name: 'Time Management',
        nameKey: 'softSkills.timeManagement',
        icon: timeManagementIcon,
      },
      {
        id: 'teamwork',
        name: 'Teamwork',
        nameKey: 'softSkills.teamwork',
        icon: teamworkIcon,
      },
    ],
  },
};
