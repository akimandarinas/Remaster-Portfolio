import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Iñigo",
  lastName: "de Zavala",
  name: `Iñigo de Zavala`,
  role: "Full-Stack Developer",
  avatar: "/images/avatar.jpg",
  email: "dezavalai94@gmail.com",
  location: "Europe/Madrid", 
  languages: ["Spanish", "English"], 
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/akimandarinas",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/i%C3%B1igoz-0b52n28w1/",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Empowering ideas through code, cloud and security</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">ChatAPI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      I'm Iñigo, a full-stack developer
      building tested webapps, deployed in cloud. After hours, I build my own projects.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: true,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Selene is a Jakarta-based design engineer with a passion for transforming complex challenges
        into simple, elegant design solutions. Her work spans digital interfaces, interactive
        experiences, and the convergence of design and technology.
      </>
    ),
  },
  work: {
    display: true, 
    title: "Work Experience",
    experiences: [
      {
        company: "Rey Juan Carlos University",
        timeframe: "2024 - 2025",
        role: "Full-Stack Developer",
        achievements: [
          <>
           I redesigned, developed, and implemented a dual-purpose corporative application with ZendFramework, Javascript, Tailwind and SQLServer for the educational institution's staff, which is monitored and managed through another complex internal administrative management application.
          </>,
          <>
            Deployed on the institution's servers, clean-architecture, design patterns and security layers were added for both domain, application, components and API routes.
          </>,
        ],
        images: [
        
          {
            src: "/images/projects/project-01/image-04.jpg",
            alt: "Login page of the management app for Rey Juan Carlos University",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
  
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Centro Integral de FP Ignacio Ellacuría",
        description: <>Web Application Development – Advanced Vocational Training (DAW)</>,
      },
      {
        name: "Universidad Politécnica de Madrid",
        description: <>Degree in Fundamentals of Architecture (3 courses).</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "",
    skills: [
      {
        title: "TECHNICAL SKILLS",
        description: (
          <>  </>
        ),
        tags: [
          {
            name: "TypeScript",
            icon: "typescript",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Angular",
            icon: "angular",
          },
          {
            name: "Node.js",
            icon: "nodejs",
          },
          {
            name: "PHP",
            icon: "php",
          },
          {
            name: "Python",
            icon: "python",
          },
          {
            name: "Django",
            icon: "django",
          },
          {
            name: "Docker",
            icon: "docker",
          },
          {
            name: "Kubernetes",
            icon: "kubernetes",
          },
          {
            name: ".NET",
            icon: "dotnet",
          },
          {
            name: "C#",
            icon: "csharp",
          },
          {
            name: "SQL",
            icon: "sql",
          },
          {
            name: "Tailwind",
            icon: "tailwind",
          },
          {
            name: "Azure",
            icon: "cloud",
          },
          {
            name: "AWS",
            icon: "aws",
          },
          {
            name: "Cisco Networking",
            icon: "cisco",
          },
          {
            name: "Fortinet",
            icon: "fortinet",
          },
          {
            name: "Security",
            icon: "security",
          }
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          /*
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },*/
        ],
      },
      {
        title: "CERTIFICATES",
        description: (
          <>Enhance and highlight my skills in full-stack development, security, and cloud.</>
        ),
        tags: [],
        
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          
        ],
      },
      {
        title: "COURSES",
        description: (
          <>Enhance and highlight my skills in full-stack development, security, and cloud.</>
        ),
        tags: [],
        
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },  
    ],
  },
};

/*const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};*/

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

//export { person, social, newsletter, home, about, blog, work, gallery };
export { person, social, newsletter, home, about, work, gallery };
