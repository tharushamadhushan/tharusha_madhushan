import React from "react";

interface TimelineItem {
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

const experience: TimelineItem[] = [
  {
    title: "Intern Software Engineer",
    subtitle: "Cypso Labs Pvt (Ltd)",
    date: "2024 - 2025",
    description: "Six month internship.",
  },
  {
    title: "Computer Operator",
    subtitle: "Divisional Secretariat Kesbawa",
    date: "2021",
    description: "Contributed using Microsoft Office, Photoshop, and networking.",
  },
];

const education: TimelineItem[] = [
  {
    title: "Graduate Diploma in Software Engineering",
    subtitle: "IJSE|Institute of Software Engineering",
    date: "2022 - 2025",
    description: "I completed a diploma in software engineering.",
  },
  {
    title: "ICT NVQ Level 3",
    subtitle: "Vocational Training Authority of Sri Lanka",
    date: "2020 - 2021",
    description: "Completed courses on MS Office, Photoshop, Networking Cable.",
  },
  {
    title: "GCE A/L",
    subtitle: "Sri Saralankara Maha Vidyalaya",
    date: "2016 - 2019",
    description: "Pass.",
  },
];

const TimelineSection: React.FC<{ title: string; items: TimelineItem[] }> = ({ title, items }) => {
  return (
    <div className="mb-16">
      <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-yellow-400 to-orange-600 text-transparent bg-clip-text text-center">{title}</h2>
      <div className="relative border-l-2 border-yellow-400 ml-4 md:ml-20">
        {items.map((item, index) => (
          <div key={index} className="mb-10 ml-6 md:ml-10 relative">
            <span className="absolute -left-7 md:-left-10 flex items-center justify-center w-5 h-5 rounded-full bg-yellow-400"></span>
            <h3 className="text-2xl font-semibold">{item.title}</h3>
            <h4 className="text-lg text-gray-300">{item.subtitle}</h4>
            <span className="text-sm text-gray-400">{item.date}</span>
            <p className="mt-2 text-gray-200">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const ExperienceEducation: React.FC = () => {
  return (
    <section
      id="experience-education"
      className="min-h-screen px-6 md:px-16 py-16 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white"
    >
      <TimelineSection title="Experience" items={experience} />
      <TimelineSection title="Education" items={education} />
    </section>
  );
};

export default ExperienceEducation;
