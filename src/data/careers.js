/**
 * Open positions shown on the Careers page.
 * Add an entry here to publish a posting. Each position supports:
 * slug, title, location, type, summary, description (array of paragraphs),
 * responsibilities (array), minimumQualifications (array),
 * and additionalQualifications (array).
 */
const openPositions = [
  {
    slug: "systems-engineer-mechanical",
    title: "Systems Engineer – Mechanical",
    location: "Visakhapatnam, AP – India",
    listSummary:
      "We are seeking a mechanical engineer with a passion for systems modeling and analysis.",
    summary: [
      "Simutopia is a software and engineering consulting company headquartered in Tampa, Florida, USA.",
      "Our mission is to advance design and innovation through simulation and analysis. We help our clients accelerate the creation of innovative products and services by providing modeling, simulation, and analysis services, drawing on our core strength: our passion and experience in model-based design.",
      "We are seeking a mechanical engineer who is passionate about systems modeling and analysis. In this role, you will work closely with project leaders to define project requirements, build models, and write code. You will also document how to run the models and code you develop.",
      "Our customers work across automotive, industrial automation and machinery, entertainment, medical devices, and robotics.",
      "This position is based at Simutopia’s India office in Visakhapatnam, AP – India.",
    ],
    responsibilities: [
      "Work closely with project leader to conduct discovery and analyses to define project goals and requirements",
      "Develop system level dynamic simulation models using Simulink, Stateflow, Simscape",
      "Work with CAD models for creating/updating designs, creating 2D production drawings",
      "Perform structural integrity analysis using finite element method (FEM)",
      "Develop custom UI applications using MATLAB App Designer",
      "Write documentation on how to run the developed models and code",
    ],
    minimumQualifications: [
      "A bachelor’s degree in mechanical engineering is required",
      "Strong understanding of mechanical engineering principles in the areas of mechanics, machine dynamics, and thermodynamics",
      "Proficiency with CAD software tools such as SolidWorks",
      "Proficiency with MATLAB and Simulink",
    ],
    additionalQualifications: [
      "M.S./M.Tech in engineering",
      "2 – 5 years of professional experience in an engineering organization",
      "Knowledge of control theory",
      "Knowledge of finite element modeling using ANSYS",
      "Experience using Simscape Multibody",
    ],
  },
];

export const getPositionBySlug = (slug) =>
  openPositions.find((position) => position.slug === slug);

export default openPositions;
