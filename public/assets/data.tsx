import { FC, ForwardRefExoticComponent, SVGProps } from "react";
import { NavbarProps } from "../../src/components/Navbar";
import { DashboardProps } from "../../src/pages/Dashboard";
import { EngineeringProps } from "../../src/pages/Engineering";
import { DIYProps } from "../../src/pages/DIY";
import { IconProps } from "react-feather";
import GithubIcon from "../../src/components/Icon/GithubIcon";
import InstagramIcon from "../../src/components/Icon/InstagramIcon";
import LinkedInIcon from "../../src/components/Icon/LinkedInIcon";
import StackOverflowIcon from "../../src/components/Icon/StackOverflowIcon";
import TwitterIcon from "../../src/components/Icon/TwitterIcon";
import {
  AcademicCapIcon,
  BuildingOffice2Icon,
  CalendarIcon,
  FlagIcon,
  MapIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

type ProjectProps = {
  id: number;
  title: string;
  videoSrc?: string;
  videoMarks: { value: number; label: string }[];
  sliderColor?: string; // Only in hexa code
};

type ResumeProps = {
  file: string;
  heroData: Hero;
  aboutData: About;
  skills: SkillGroup[];
  education: TimelineItemProps[];
  experience: TimelineItemProps[];
  socialLinks: Social[];
};

export interface Hero {
  name: string;
  description: JSX.Element;
}

export interface About {
  profileImageSrc?: string;
  description: string;
  aboutItems: AboutItem[];
}

export interface AboutItem {
  label: string;
  text: string;
  Icon?: ForwardRefExoticComponent<Omit<SVGProps<SVGSVGElement>, "ref">>;
}

export interface Skill {
  name: string;
  level: number;
  max?: number;
}

export interface SkillGroup {
  name: string;
  skills: Skill[];
}

export interface TimelineItemProps {
  date: string;
  location: string;
  title: string;
  content: JSX.Element;
}

export interface Social {
  label: string;
  Icon: FC<IconProps>;
  href: string;
}

export const navList: NavbarProps = {
  itemsArray: [
    {
      id: 1,
      title: "Product Design",
      path: "/",
      activePrefixes: ["/project/"],
    },
    { id: 2, title: "Projects", path: "/Projects" },
    { id: 3, title: "DIY", path: "/DIY" },
    { id: 4, title: "Resume", path: "/Resume" },
  ],
};

// Dummy data for the DIY page — each project has 2 images to cycle through.
// DIY images live in /assets/images/DIY and are named
// "project <N>_image <M>.jpg" — e.g. "project 1_image 2.jpg".
// diyImages(1, 2) gives images 1..2 of project 1.
const diyImages = (project: number, count: number, ext = "jpg") =>
  Array.from({ length: count }, (_, i) =>
    encodeURI(`/assets/images/DIY/project ${project}_image ${i + 1}.${ext}`)
  );

export const diyData: DIYProps = {
  projects: [
    {
      id: 1,
      title: "Hand-Stitched Leather Sneakers",
      images: diyImages(1, 2),
    },
    {
      id: 2,
      title: "Wood-Carved Pendant",
      images: diyImages(2, 2, "JPG"),
    },
    {
      id: 3,
      title: "Clay Snowman",
      images: diyImages(3, 2),
    },
    {
      id: 4,
      title: "Brass Ring",
      // Only one image exists for project 4 so far.
      images: diyImages(4, 1, "JPG"),
    },
    {
      id: 5,
      title: "Heart-Shaped Box",
      images: diyImages(5, 2, "JPG"),
    },
    {
      id: 6,
      title: "Hand-Stitched Shoulder Bag",
      images: diyImages(6, 2),
    },
  ],
};

// Dummy data for the Engineering page — swap images/text for real content.
export const engineeringData: EngineeringProps = {
  categories: [
    {
      id: 1,
      title: "Reciprocating Pump Head",
      subtitle: "Detail & assembly drawings, GD&T and BOMs",
      slides: [
        {
          id: 101,
          title: "Pump Head on the Skid",
          description:
            "The finished triplex pump head in the workshop, mounted on its skid with the gearbox and electric motor.",
          image: "/assets/images/PROJECTS/project%201_image%201.jpg",
          tags: ["Photo", "Pump Skid"],
        },
        {
          id: 102,
          title: "Pump Head Video",
          description:
            "A video of the reciprocating pump head.",
          image: "/assets/images/PROJECTS/project%201_image%202.mp4",
          tags: ["Video"],
        },
        {
          id: 103,
          title: "Pump Head Assembly Drawing",
          description:
            "Assembly drawing of the flanged 3C120 P90 pump head group, with section view, isometric view and a 316L stainless steel bill of materials.",
          image: "/assets/images/PROJECTS/project%201_image%203.jpg",
          tags: ["Assembly Drawing", "BOM"],
        },
        {
          id: 104,
          title: "Stuffing Box Detail Drawing",
          description:
            "Detail drawing of the 316L stuffing box, with section views, GD&T, H7 fits and a buttress thread detail.",
          image: "/assets/images/PROJECTS/project%201_image%204.jpg",
          tags: ["Detail Drawing", "GD&T"],
        },
        {
          id: 105,
          title: "General Arrangement Drawing",
          description:
            "General arrangement of the lean glycol circulation pump skid, with overall dimensions, connections, nameplate and pump data.",
          image: "/assets/images/PROJECTS/project%201_image%205.jpg",
          tags: ["General Arrangement", "Dimensions"],
        },
      ],
    },
    {
      id: 2,
      title: "Mining Mask",
      subtitle: "Product design for injection moulding & ergonomics",
      slides: [
        {
          id: 201,
          title: "Debris-Blocking Front Cover",
          description:
            "The front cover I designed to block debris from reaching the filter, with an integrated button.",
          image: "/assets/images/PROJECTS/project%202_image%201_10s.mp4",
          tags: ["Prototype", "Video"],
        },
        {
          id: 202,
          title: "Draft Angles for Injection Moulding",
          description:
            "Draft angle analysis of the front cover, showing the part is suitable for injection moulding.",
          image: "/assets/images/PROJECTS/project%202_image%202.png",
          tags: ["Draft Analysis", "Injection Moulding"],
        },
        {
          id: 203,
          title: "Snap-Fit Assembly",
          description:
            "Section view of the working snap fits that hold each component of the front cover together.",
          image: "/assets/images/PROJECTS/project%202_image%203.png",
          tags: ["Snap Fits", "Section View"],
        },
        {
          id: 204,
          title: "Improved Head Straps",
          description:
            "The strap improvements I made to spread the mask's weight more evenly across the head, from CAD design to prototype.",
          image: "/assets/images/PROJECTS/project%202_image%204.jpg",
          tags: ["Ergonomics", "Prototype"],
        },
      ],
    },
    {
      id: 4,
      title: "Kindergarten Toy Sanitizing Device",
      subtitle:
        "MSc synthesis project at Politecnico di Milano: product design, structure & manufacturing",
      slides: [
        {
          id: 401,
          title: "Care Toy Sanitizer",
          description:
            "Final render of Care, a drum-type device that sanitizes kindergarten toys, with a soft rounded shell and an LED status ring.",
          image: "/assets/images/PROJECTS/project%203_image%201.jpg",
          tags: ["Render", "Product Design"],
        },
        {
          id: 402,
          title: "Locking Wheel System",
          description:
            "Installation on lockable casters: one pedal step turns the king pin to lock or release the wheels, so staff can move the unit and park it securely.",
          image: "/assets/images/PROJECTS/project%203_image%202.jpg",
          tags: ["Installation", "Mechanism"],
        },
        {
          id: 403,
          title: "Interface Usability",
          description:
            "Exploded view of the interface subsystem (ABS buttons, springs, indicator lights and PCB), with on/off, small or big toy modes, start and a red stop button.",
          image: "/assets/images/PROJECTS/project%203_image%203.jpg",
          tags: ["Interface", "Injection Moulding"],
        },
        {
          id: 404,
          title: "External Loading Resistance",
          description:
            "FEM analysis of the structure when a child pushes or leans on it, with a maximum displacement of only 0.11 mm.",
          image: "/assets/images/PROJECTS/project%203_image%204.jpg",
          tags: ["FEM", "Structural"],
        },
        {
          id: 405,
          title: "Internal Structure",
          description:
            "The sheet-metal frame: front and back structures, the bottom structure and the pedal mount, which carry the drum and the mechanical parts.",
          image: "/assets/images/PROJECTS/project%203_image%205.jpg",
          tags: ["Sheet Metal", "Frame"],
        },
        {
          id: 406,
          title: "PCB Controller",
          description:
            "The control board, housed in a clip-on cover inside the base and cooled by a San Ace 40 fan, held in place with push-in plastic rivets.",
          image: "/assets/images/PROJECTS/project%203_image%206.jpg",
          tags: ["Electronics", "Cooling"],
        },
        {
          id: 407,
          title: "Manufacturing",
          description:
            "Full exploded view showing how each part is made: injection moulding, thermoforming, stamping, roll forming, deep drawing and welding.",
          image: "/assets/images/PROJECTS/project%203_image%207.jpg",
          tags: ["DFM", "Exploded View"],
        },
        {
          id: 408,
          title: "Care in the Classroom",
          description:
            "Care placed in kindergarten classrooms, where its compact rounded form fits in with the furniture and play areas.",
          image: "/assets/images/PROJECTS/project%203_image%208.jpg",
          tags: ["Context", "Render"],
        },
      ],
    },
    {
      id: 3,
      title: "Double Diaphragm Pump Skid",
      subtitle: "API 675 skid: general arrangement, baseplate & assembly",
      slides: [
        {
          id: 301,
          title: "General Arrangement Drawing",
          description:
            "General arrangement of the double-effect diaphragm water wash makeup pump skid, with overall dimensions, centre of gravity, foundation loads, allowable nozzle loads and thermal growth at the end connections.",
          image: "/assets/images/PROJECTS/Project%204_image%201.jpg",
          tags: ["General Arrangement", "API 675"],
        },
        {
          id: 302,
          title: "Pressure Instrumentation",
          description:
            "Pressure transmitter installed on the skid, with its isolation valve, flanged connection and earthing cable.",
          image: "/assets/images/PROJECTS/Project%204_image%202.jpg",
          tags: ["Photo", "Instrumentation"],
        },
        {
          id: 303,
          title: "Baseplate Fabrication Drawing",
          description:
            "Fabrication drawing of the welded S235JR baseplate, with details of the lifting lugs, earthing bosses and cable entry plate.",
          image: "/assets/images/PROJECTS/Project%204_image%203.jpg",
          tags: ["Fabrication Drawing", "Welded Frame"],
        },
        {
          id: 304,
          title: "Assembled Skid",
          description:
            "The assembled skid in the workshop: pump, gear reducer and motor on the baseplate, with supports, piping and earthing connections.",
          image: "/assets/images/PROJECTS/Project%204_image%204.jpg",
          tags: ["Photo", "Assembly"],
        },
      ],
    },
  ],
};

export const dashboardData: DashboardProps = {
  itemsArray: [
    {
      id: 1,
      title: "DRIVING GAMING CONTROLLER",
      description:
        "A gaming controller featuring a 900-degree thumb steering wheel, plus acceleration and brake triggers, designed for driving enthusiasts",
      image: "/assets/images/dashboard-cards/controller-card.png",
    },
    {
      id: 2,
      title: "WINTER OLYMPICS HISTORY SHOWCASE ROOM",
      description:
        "A mirrored box room with a wooden interior, showcasing the greatest historical moments of the Winter Olympics",
      image: "/assets/images/dashboard-cards/olympics-card.png",
    },
    {
      id: 3,
      title: "ORGAN-ON-CHIP MULTIWELL PLATE SYSTEM",
      description:
        "Design of an Organ-on-Chip multiwell plate to culture 3D cell microtissues and provide mechanical stimuli",
      image: "/assets/images/dashboard-cards/ooc-card.png",
    },
    {
      id: 4,
      title: "TRIPLEX RECIPROCATING PUMP",
      description:
        "A triplex reciprocating pump designed for high-pressure and aggressive fluid transfer in industrial settings",
      image: "/assets/images/dashboard-cards/pump-card.png",
    },
    {
      id: 5,
      title: "KINDERGARTEN TOY SANITIZER",
      description:
        "An all-in-one toy sanitizing system prioritizing time efficiency and child safety",
      image: "/assets/images/dashboard-cards/sanitizer-card.png",
    },
  ],
};

export const projectsList: ProjectProps[] = [
  {
    id: 1,
    title: "DRIVING GAMING CONTROLLER",
    videoSrc: "/assets/videos/driving_controller_showcase.mp4",
    videoMarks: [
      { value: 1, label: "" },
      { value: 3, label: "Showcase" },
      { value: 14.2, label: "Main Features" },
      { value: 21.2, label: "Triggers" },
      { value: 34.9, label: "Inside look" },
      { value: 44.5, label: "Components" },
      { value: 53, label: "Assembly" },
      { value: 55, label: "GAD" },
    ],
    sliderColor: "#fc4444",
  },
  {
    id: 2,
    title: "WINTER OLYMPICS HISTORY SHOWCASE ROOM",
    videoSrc: "/assets/videos/Winter_Olympics_Box_History.mp4",
    videoMarks: [
      { value: 2.5, label: "Outside View" },
      { value: 5, label: "Inside View 1" },
      { value: 8, label: "Inside View 2" },
      { value: 9.5, label: "Outside View" },
    ],
    sliderColor: "#b644fc",
  },
  {
    id: 3,
    title: "ORGAN-ON-CHIP MULTIWELL PLATE SYSTEM",
    videoSrc: "/assets/videos/OOC_complete_ 300925.mov",
    videoMarks: [
      { value: 0.2, label: "Showcase" },
      { value: 4.2, label: "Sub assemblies" },
      { value: 9.2, label: "ValveRamp" },
      { value: 12.2, label: "OOC features" },
      { value: 16, label: "OOC layers" },
      { value: 22.5, label: "Pipetting" },
      { value: 33, label: "Pneumatic path" },
      { value: 49, label: "Mechanical actuation" },
    ],
    sliderColor: "#ff8724ff",
  },
  {
    id: 4,
    title: "TRIPLEX RECIPROCATING PUMP",
    videoSrc: "/assets/videos/Triplex_pump_animation_compressed.mp4",
    videoMarks: [
      { value: 3, label: "Pump overview" },
      { value: 19, label: "Coupling" },
      { value: 23, label: "Components" },
      { value: 32, label: "Pump head" },
      { value: 37, label: "Mechanism" },
      { value: 44, label: "Leakage recovery system" },
      { value: 52, label: "Baseplate features" },
      { value: 61, label: "Mounting" },
      { value: 65, label: "Final view" },
    ],
    sliderColor: "#42a1ff",
  },
  {
    id: 5,
    title: "Drive controller showcase",
    videoSrc: "/assets/videos/driving_controller_showcase.mp4",
    videoMarks: [
      { value: 3, label: "" },
      { value: 21, label: "Features 1" },
      { value: 23, label: "Features 2" },
      { value: 31, label: "Inside look" },
      { value: 37, label: "Components" },
      { value: 44, label: "Assembly" },
      { value: 53, label: "Assembly" },
      { value: 61, label: "Assembly" },
      { value: 65, label: "Assembly" },
    ],
  },
];

export const resumeData: ResumeProps = {
  file: "/assets/documents/resume.pdf",
  heroData: {
    name: `I'm Tim Baker.`,
    description: (
      <>
        <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
          I'm a Victoria based{" "}
          <strong className="text-stone-100">
            Full Stack Software Engineer
          </strong>
          , currently working at{" "}
          <strong className="text-stone-100">Instant Domains</strong> helping
          build a modern, mobile-first, domain registrar and site builder.
        </p>
        <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
          In my free time time, you can catch me training in{" "}
          <strong className="text-stone-100">Muay Thai</strong>, plucking my{" "}
          <strong className="text-stone-100">banjo</strong>, or exploring
          beautiful <strong className="text-stone-100">Vancouver Island</strong>
          .
        </p>
      </>
    ),
  },
  aboutData: {
    profileImageSrc: "/assets/images/personal/profile-pic.jpg",
    description: `Use this bio section as your way of describing yourself and saying what you do, what technologies you like
                  to use or feel most comfortable with, describing your personality, or whatever else you feel like throwing
                  in.`,
    aboutItems: [
      { label: "Location", text: "Victoria, BC", Icon: MapIcon },
      { label: "Age", text: "29", Icon: CalendarIcon },
      { label: "Nationality", text: "Canadian / Irish", Icon: FlagIcon },
      {
        label: "Interests",
        text: "Motorcycles, Muay Thai, Banjos",
        Icon: SparklesIcon,
      },
      { label: "Study", text: "University of Victoria", Icon: AcademicCapIcon },
      {
        label: "Employment",
        text: "Instant Domains, inc.",
        Icon: BuildingOffice2Icon,
      },
    ],
  },
  skills: [
    {
      name: "Spoken languages",
      skills: [
        {
          name: "English",
          level: 10,
        },
        {
          name: "French",
          level: 4,
        },
        {
          name: "Spanish",
          level: 3,
        },
      ],
    },
    {
      name: "Frontend development",
      skills: [
        {
          name: "React",
          level: 9,
        },
        {
          name: "Typescript",
          level: 7,
        },
        {
          name: "GraphQL",
          level: 6,
        },
      ],
    },
    {
      name: "Backend development",
      skills: [
        {
          name: "Node.js",
          level: 8,
        },
        {
          name: "Rust",
          level: 5,
        },
        {
          name: "Golang",
          level: 4,
        },
      ],
    },
    {
      name: "Mobile development",
      skills: [
        {
          name: "React Native",
          level: 9,
        },
        {
          name: "Flutter",
          level: 4,
        },
        {
          name: "Swift",
          level: 3,
        },
      ],
    },
  ],
  education: [
    {
      date: "April 2007",
      location: "Clown college",
      title: "Masters in Beer tasting",
      content: (
        <p>
          Describe your experience at school, what you learned, what useful
          skills you have acquired etc.
        </p>
      ),
    },
    {
      date: "March 2003",
      location: "School of Business",
      title: "What did you study 101",
      content: (
        <p>
          Describe your experience at school, what you learned, what useful
          skills you have acquired etc.
        </p>
      ),
    },
  ],
  experience: [
    {
      date: "March 2010 - Present",
      location: "Awesome Development Company",
      title: "Senior UX Engineer",
      content: (
        <p>
          Describe work, special projects, notable achievements, what
          technologies you have been working with, and anything else that would
          be useful for an employer to know.
        </p>
      ),
    },
    {
      date: "March 2007 - February 2010",
      location: "Garage Startup Studio",
      title: "Junior bug fixer",
      content: (
        <p>
          Describe work, special projects, notable achievements, what
          technologies you have been working with, and anything else that would
          be useful for an employer to know.
        </p>
      ),
    },
  ],
  socialLinks: [
    { label: "Github", Icon: GithubIcon, href: "https://github.com/tbakerx" },
    {
      label: "Stack Overflow",
      Icon: StackOverflowIcon,
      href: "https://stackoverflow.com/users/8553186/tim-baker",
    },
    {
      label: "LinkedIn",
      Icon: LinkedInIcon,
      href: "https://www.linkedin.com/in/timbakerx/",
    },
    {
      label: "Instagram",
      Icon: InstagramIcon,
      href: "https://www.instagram.com/reactresume/",
    },
    {
      label: "Twitter",
      Icon: TwitterIcon,
      href: "https://twitter.com/TimBakerx",
    },
  ],
};
