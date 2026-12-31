/**
 * Case study registry. Keywords must match Services section titles
 * (Areas of Expertise / Industries) for cross-links on /services.
 *
 * Description.docx template (keep consistent):
 * - Intro (one line)
 * - Goals / Approach / Outcomes
 * - Related Services (industry + areas of expertise; must match Services section titles)
 * - Closing statement (cta) — per case study; copy from the description’s last line.
 *   Site always renders a "Talk to us" button immediately before this text.
 *
 * Note: "App Development" in docs maps to Services section "Apps Development".
 */
const SERVICE_KEYWORD_ALIASES = {
  "app development": "Apps Development",
};

const normalizeServiceKeyword = (keyword) => {
  const trimmed = String(keyword).trim();
  const alias = SERVICE_KEYWORD_ALIASES[trimmed.toLowerCase()];
  return alias || trimmed;
};

/** Stable URL hash id for a Services section title (expertise or industry). */
export const toServiceSectionId = (keyword) =>
  normalizeServiceKeyword(keyword)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const getServicePath = (keyword) =>
  `/services#${toServiceSectionId(keyword)}`;

const caseStudies = [
  {
    slug: "excavator-system-design",
    title: "Excavator System Design",
    shortTitle: "Excavator",
    summary:
      "A system-level digital twin of an excavator used to size hydraulics and linkages, capture realistic soil loads, and develop control software before the first prototype.",
    keywords: [
      "Heavy Equipment",
      "Digital Twin Modeling",
      "Control Systems Modeling",
      "Apps Development",
    ],
    video: "/casestudies/excavator-system-design/excavator-system-design.mp4",
    poster: "/images/excavator-poster.jpg",
    goals: [
      "Develop an excavator system model that can be used to perform design studies.",
      "Determine pin locations for the kinematic linkages to achieve the desired working envelope.",
      "Select hydraulic actuators, pumps, valve manifolds, and other components to achieve the desired machine performance requirements.",
      "Use dynamic loads to perform structural integrity analysis for load-bearing structural elements.",
      "Design and deploy advanced control algorithms for pump and valve control to achieve the desired machine performance.",
      "Optimize energy consumption.",
    ],
    approach: [
      "Built an excavator system dynamics model integrating the mechanical and hydraulic subsystems in Simscape™.",
      "Created a cosimulation framework between Simulink® and ThreeParticle/CAE™ (DEM software) to calculate realistic dynamic soil loads experienced by the machine.",
      "Designed advanced control algorithms for the pumps and hydraulic valves to optimize energy consumption while meeting machine performance targets.",
      "Deployed the control algorithms on PLC hardware using automatic code generation tools.",
      "Validated that the controller model and deployed code behave identically through automated testing.",
      "Developed user-friendly apps to run individual design studies powered by the Simulink® models in the backend.",
    ],
    outcomes: [
      "Verified that the selected components—including hydraulic actuators and pumps—met target performance directly on the first physical prototype.",
      "Accelerated controller deployment and on-machine testing on the prototype.",
      "Established a reusable model-based design simulation framework for future product development.",
    ],
    cta: "Learn how we can help you reduce time to market using digital twins of your machines to perform design analysis and control software development.",
  },
  {
    slug: "human-flow-simulations",
    title: "Human Flow Simulations",
    shortTitle: "Human Flow",
    summary:
      "Human flow simulation for a large entertainment center to inform 3D spatial design before construction.",
    keywords: [
      "Urban Mobility Simulations",
      "Themed Entertainment",
      "Control Systems Modeling",
    ],
    video: "/casestudies/human-flow-simulations/human-flow-simulations.mp4",
    poster: "/images/human-flow-poster.jpg",
    goals: [
      "Simulate guest movement through the venue under normal and peak conditions.",
      "Compare layout options for guest experience, operational efficiency, and safety.",
      "Identify where guest-management strategies and sensing tools should be built in before construction.",
    ],
    approach: [
      "Built a detailed 3D spatial model of the entertainment center in Oasys MassMotion®.",
      "Imported the true-to-scale facility geometry directly using the “BIM Import” functionality.",
      "Designed advanced control algorithms for smart guest flow management.",
      "Performed “what-if” studies using a Monte Carlo simulation approach across a wide range of operating conditions and guest behavioral metrics.",
      "Created MATLAB® scripts to ingest data from large simulation batches and generate plots for rapid analysis.",
    ],
    outcomes: [
      "Evaluated multiple candidate layouts in simulation, eliminating the need to build full-scale physical mockups in a test facility.",
      "Enabled the client to select the layout delivering the best guest experience while meeting all operational safety requirements.",
      "Determined comfortable guest capacity for the selected layout.",
      "Verified emergency response and crowd safety across fire egress and evacuation scenarios.",
      "Identified critical locations for guest-management strategies and sensing hardware (cameras, people counters, etc.) well before construction began.",
    ],
    cta: "Learn how we can help you design safer, smarter, and more efficient spaces through human flow simulation studies.",
  },
  {
    slug: "quadruped-motion-control",
    title: "Quadruped Motion Control",
    shortTitle: "Quadruped Control",
    summary:
      "A multi-body dynamics model of a quadruped robot with full ground-contact dynamics used to size actuators and bearings and develop advanced stabilization and motion control algorithms.",
    keywords: [
      "Robotics",
      "Digital Twin Modeling",
      "Control Systems Modeling",
    ],
    video: "/casestudies/quadruped-motion-control/quadruped-motion-control.mp4",
    poster: "/images/quadruped-poster.jpg",
    goals: [
      "Develop a multi-body dynamics model of the quadruped robot to support mechanical and controls design studies.",
      "Size actuators and bearings using dynamic joint and reaction loads across target operating profiles.",
      "Design and validate advanced stabilization and motion control algorithms for dynamic locomotion.",
    ],
    approach: [
      "Built multi-body kinematics and rigid-body dynamics models of the quadruped robot in Simscape™ Multibody™, incorporating full ground-contact dynamics.",
      "Simulated target motion profiles to compute actuator joint torques and forces as well as bearing reaction loads across the mechanism.",
      "Designed a whole-body controller (WBC) capable of commanding standing balance and locomotion trajectories, including crawl and trot gaits.",
      "Trained a reinforcement learning agent for motion control using the closed-loop system dynamics model (robot plant and WBC) as the simulation environment.",
      "Created a hybrid control architecture combining the deterministic WBC with the reinforcement learning agent to achieve highly dynamic gaits.",
    ],
    outcomes: [
      "Sized the actuators and bearings required for the quadruped robot to achieve target motion trajectories prior to hardware build.",
      "Demonstrated a hybrid control architecture combining whole-body control and reinforcement learning to reliably execute highly dynamic gaits.",
    ],
    cta: "Learn how we can help you reduce time to market using digital twins of your machines to perform design analysis and control software development.",
  },
  {
    slug: "h2-refueling",
    title: "H₂ Refueling Station System Dynamics Model",
    shortTitle: "H₂ Refueling",
    summary:
      "A dynamic simulation model of an H₂ refueling station, used to optimize station capacity, size components, and design supervisory controls.",
    keywords: [
      "Digital Twin Modeling",
      "Control Systems Modeling",
      "Apps Development",
      "Hydrogen Industry",
    ],
    video: "/casestudies/h2-refueling/h2-refueling.mp4",
    poster: "/images/h2-refueling-poster.jpg",
    goals: [
      "Simulate H₂ flow accurately from the station into the vehicle tank.",
      "Control the station valves and dispensing unit to meet the refueling requirements.",
      "Determine the station capacity and component sizes needed for the target vehicle demand, within the station configuration and operational constraints.",
    ],
    approach: [
      "Built a 1D energy-based model of the refueling process in Simscape™ Fluids.",
      "Implemented the supervisory control logic in Stateflow®.",
      "Used Simulink® PLC Coder to generate structured-text (ST) function blocks from the control logic for deployment on a PLC.",
      "Developed an app using MATLAB® App Designer™ that runs the simulation model to evaluate station capacity and component sizes for a given set of station configuration constraints, station operating constraints, number of vehicles to be filled, initial/final thermodynamic conditions in the vehicle tank, and station ambient temperature.",
    ],
    outcomes: [
      "Delivered a closed-loop simulation platform that evaluates different station configurations alongside the supervisory control logic, enabling the client to rapidly iterate on designs to meet customer needs.",
      "Created one of the industry’s first apps for H₂ refueling station capacity planning, optimization, and component sizing.",
    ],
    cta: "Learn how we can help you mitigate risk in planning and designing large-scale, multi-domain physical systems by performing design optimization studies before you start to build.",
  },
  {
    slug: "h2-fuel-cell-power-system",
    title: "H₂ Fuel Cell Power System",
    shortTitle: "H₂ Fuel Cell",
    summary:
      "Models of a PEM fuel cell power system and a fuel cell–battery vehicle powertrain, used to size components and to test and validate client-supplied energy management and control software in MIL and HIL.",
    keywords: [
      "Digital Twin Modeling",
      "Control Systems Modeling",
      "Real-Time Simulation & Testing",
      "Apps Development",
      "Hydrogen Industry",
    ],
    poster: "/images/h2-fuel-cell-poster.jpg",
    goals: [
      "Build a 0D (steady-state) vehicle dynamics model for powertrain component sizing and selection.",
      "Create a 1D system-level vehicle dynamics model to perform design studies and validate an energy management control strategy that splits power between the battery and the fuel cell.",
      "Develop a 1D system-level dynamic model of a proton exchange membrane (PEM) fuel cell power system (FCPS), including the stack and balance-of-plant (BoP), to perform design studies and validate control software using MIL and HIL workflows.",
    ],
    approach: [
      "Developed a MATLAB® App Designer™ app with a fast 0D (steady-state) vehicle dynamics model. Users could specify vehicle parameters and performance requirements and select a standard drive cycle. The app reported the energy and power consumed by each component so sizes could be iterated to meet those requirements.",
      "Built a 1D energy-based vehicle dynamics model in Simscape™, with adjustable plant-model fidelity to support real-time simulation on a HIL bench.",
      "Built a PEM FCPS model, including stack and BoP modules, in Simscape™ Fluids.",
      "Developed a stack simulator app that runs the Simscape stack model for specified operating conditions and reports stack voltage and other metrics, so stack parameters can be tuned to match experimental I-V polarization curves.",
      "Integrated the FCPS and battery subsystems into the 1D vehicle dynamics model and set up a closed-loop model-in-the-loop (MIL) simulation to test and validate the client-supplied power-split energy management control strategy.",
      "Deployed the FCPS plant model on a Beckhoff PLC and ran it in real time to test and validate the client-supplied control software on a hardware-in-the-loop (HIL) bench.",
    ],
    outcomes: [
      "Delivered a fast-running steady-state vehicle powertrain calculator app for preliminary component sizing.",
      "The client uses the stack simulator app to tune stack parameters and build more representative digital twins. The client reported closer matches to test-based I-V curves and cut tuning time to less than half of what it took previously.",
      "Validated the client-supplied power-split energy management strategy in closed-loop MIL simulation of the integrated vehicle, battery, and FCPS model.",
      "The client uses the HIL bench for driver-in-the-loop simulations that demonstrate the virtual FCPS to potential customers.",
    ],
    cta: "Learn how we can help you size fuel cell powertrains, validate energy management controls, and test control software with real-time simulation before you build.",
  },
  {
    slug: "animatronics-system-design",
    title: "Animatronics System Design",
    shortTitle: "Animatronics",
    summary:
      "Multi-body dynamics models of an animatronic figure used to validate kinematics, size actuators and bearings from joint loads, and deploy inverse-kinematics control before production.",
    keywords: [
      "Mechanical Design, Structural Analysis & Drawings",
      "Control Systems Modeling",
      "Real-Time Simulation & Testing",
      "Themed Entertainment",
      "Robotics",
    ],
    video: "/casestudies/animatronics-system-design/animatronics-system-design.mp4",
    poster: "/images/animatronics-poster.jpg",
    goals: [
      "Develop a multi-body dynamics model of the animatronic system for design studies.",
      "Validate the range of motion for each mechanism.",
      "Select actuators and bearings based on dynamic loads at the joints.",
      "Conduct structural integrity analysis (FEA) on critical components using those dynamic loads.",
      "Run modal analysis on the entire figure to determine natural frequencies.",
      "Design and deploy advanced motion control algorithms, including inverse kinematics (IK), to generate motor commands from desired end-effector motion.",
    ],
    approach: [
      "Built multi-body kinematics and rigid-body dynamics (RBD) models of the animatronic system in Simscape™ Multibody™ by leveraging our home-grown NewtonsLab toolset.",
      "Validated the range of motion for each mechanism using the kinematics models.",
      "Calculated actuator joint torques, forces, and bearing reaction loads for target motion profiles using the RBD models.",
      "Selected actuators and performed bearing-life calculations with the NewtonsLab post-processing tool.",
      "Conducted static structural analysis in Ansys® on key components using critical load cases from the RBD simulations.",
      "Deployed the IK calculations that transform end-effector motion into actuator motion commands on the PLC control system using automatic code-generation tools.",
    ],
    outcomes: [
      "Converged rapidly with the client on a design that met all kinematic and dynamic motion requirements, significantly cutting concept-to-production time.",
      "Determined exact actuator requirements early enough for the client to pre-order components with up to 6-month lead times and meet the target production schedule.",
    ],
    cta: "Learn how we can help streamline your machine design and controls development using model-based design.",
  },
  {
    slug: "wheel-loader-cvt-design",
    title: "Wheel Loader CVT Design",
    shortTitle: "Wheel Loader CVT",
    summary:
      "A multi-domain wheel loader and power-split hydromechanical CVT model used to optimize gear ratios, evaluate efficiency, and validate seamless clutch-shift control logic.",
    keywords: [
      "Heavy Equipment",
      "Digital Twin Modeling",
      "Control Systems Modeling",
      "Apps Development",
    ],
    video: "/casestudies/wheel-loader-cvt-design/wheel-loader-cvt-design.mp4",
    poster: "/images/wheel-loader-poster.jpg",
    goals: [
      "Model full-vehicle wheel loader dynamics to define torque and speed requirements for a new CVT architecture.",
      "Build a dynamic simulation model of a power-split hydromechanical CVT to evaluate transient behavior and efficiency.",
      "Optimize CVT system parameters for maximum duty-cycle efficiency while satisfying performance targets and packaging constraints.",
      "Integrate the CVT subsystem into the full-vehicle model to develop and validate supervisory clutch-control logic.",
    ],
    approach: [
      "Built a multi-domain wheel loader system model in Simscape™ capturing coupled mechanical drivetrain and working-hydraulic loads.",
      "Modeled the power-split hydromechanical CVT architecture by combining planetary gear trains and hydrostatic pump/motor dynamics in Simscape™ Driveline™ and Simscape™ Multibody™.",
      "Developed a custom MATLAB® optimization app to tune planetary gear ratios against power transmission requirements, pump characteristics, and spatial packaging limits.",
      "Designed a supervisory state-machine controller in Stateflow® to manage range shifts and clutch engagement, validating smooth transitions within the closed-loop vehicle model.",
    ],
    outcomes: [
      "Delivered a reusable MATLAB® optimization app that rapidly identifies optimal planetary gear ratios from vehicle and packaging specs, significantly cutting manual design iteration time.",
      "Demonstrated a scalable workflow integrating Simscape™ Driveline™ and Multibody™ models to evaluate system efficiency and shift quality prior to physical prototyping.",
      "Verified supervisory clutch-control logic under realistic wheel loader duty cycles, ensuring smooth power delivery across operating modes.",
    ],
    cta: "Learn how we can help you reduce time to market using digital twins of your machines to perform design analysis and control software development.",
  },
  {
    slug: "realistic-soil-loads-using-dem",
    title: "Realistic Soil Loads Modeling using DEM",
    shortTitle: "Soil Loads using DEM",
    summary:
      "Cosimulation between Simscape™ and ThreeParticle/CAE™ that brings realistic bulk-material loads into system-level models of material-handling machines.",
    keywords: [
      "Heavy Equipment",
      "Digital Twin Modeling",
      "Control Systems Modeling",
    ],
    video: "/casestudies/realistic-soil-loads-using-dem/realistic-soil-loads-using-dem.mp4",
    poster: "/images/soil-loads-poster.jpg",
    goals: [
      "Build a cosimulation framework between Simscape™ and ThreeParticle/CAE™ (DEM) that can pass realistic dynamic bulk-material loads into a system-level machine model.",
      "Use the framework on an excavator example to incorporate soil–bucket interaction loads for mechanical design analysis and advanced controls design.",
      "Establish a reusable approach for material-handling equipment where bulk-material contact loads drive machine performance.",
    ],
    approach: [
      "Built an excavator system dynamics model integrating the mechanical and hydraulic subsystems in Simscape™.",
      "Created a cosimulation framework between Simulink® / Simscape™ and ThreeParticle/CAE™ to calculate realistic dynamic soil loads experienced by the machine.",
      "Coupled DEM-predicted contact loads back into the system-level model so design and controls studies reflect true bulk-material interaction forces.",
      "Developed custom application tooling that combines the two simulation platforms into a practical workflow for engineers.",
    ],
    outcomes: [
      "Enabled accurate calculation of soil loads—often a critical share of the overall dynamic loads on the machine—inside the system-level simulation.",
      "Delivered a reusable cosimulation framework for incorporating realistic dynamic load interactions between bulk materials and material-handling equipment.",
      "Demonstrated that combining Simscape™ and ThreeParticle/CAE™ in a custom software workflow makes DEM-informed system design practical for engineering teams.",
    ],
    cta: "Learn how we can help you bring realistic bulk-material loads into your system models through cosimulation between multi-domain machine models and DEM.",
  },
  {
    slug: "forklift-stability-analysis",
    title: "Forklift Stability Analysis",
    shortTitle: "Forklift Stability",
    summary:
      "A system-level dynamic simulation model of a forklift used to study driving dynamics and stability across payload, mast, and steering conditions.",
    keywords: [
      "Heavy Equipment",
      "Digital Twin Modeling",
      "Data Analysis",
    ],
    video: "/casestudies/forklift-stability-analysis/forklift-stability-analysis.mp4",
    poster: "/images/forklift-poster.jpg",
    goals: [
      "Model the major forklift components in CAD, including the chassis, drivetrain, steering axle, and mast.",
      "Build a Simscape™ Multibody™ model to study how payload, fork side shift, mast height, and mast tilt affect the response to steering maneuvers.",
      "Refine actuator requirements using dynamic simulation with simplified actuator models.",
    ],
    approach: [
      "Created and imported CAD geometry to represent masses, inertias, and joint locations across the chassis, driven front wheels, steering rear axle, tire–ground contact, and three-stage mast with carriage and lift cables.",
      "Configured constant-radius and step-steer test scenarios, logging wheel speeds, vehicle position, and wheel normal forces.",
      "Swept payload from 0 to 4,500 kg across three fork side-shift positions, four lift heights up to 4.8 m, and five mast tilts from −5° to 10°.",
    ],
    outcomes: [
      "Demonstrated a workflow for running and comparing virtual stability tests across a large set of operating scenarios.",
      "Confirmed that design parameters could be adjusted and retested against identical inputs to quantify trade-offs in stability and control.",
    ],
    cta: "Learn how we can help you evaluate machine stability and design trade-offs with system-level models before the first hardware prototype.",
  },
  {
    slug: "mining-loader",
    title: "Mining Loader System Design",
    shortTitle: "Mining Loader",
    summary:
      "A Simscape™ digital twin of a battery-electric underground mining loader used to size components, run virtual load-cycle tests, and develop a machine learning–based virtual sensor that estimates stopping distance.",
    keywords: [
      "Heavy Equipment",
      "Digital Twin Modeling",
      "Control Systems Modeling",
      "Apps Development",
      "Data Analysis",
    ],
    video: "/casestudies/mining-loader/mining-loader.mp4",
    poster: "/images/mining-loader-poster.jpg",
    goals: [
      "Size steering, boom lift, and bucket tilt actuators, and support motor sizing and controller design.",
      "Refine system requirements by simulating a complete loading and unloading cycle.",
      "Estimate stopping distance for collision avoidance across speeds, payloads, boom angles, and slopes.",
    ],
    approach: [
      "Modeled and imported CAD for an articulated loader with a 14 metric ton payload capacity, coupling a multibody chassis to a 1D driveline with two powered axles and disc brakes.",
      "Used prescribed motion for rapid sizing studies and force-driven actuation to evaluate cylinders.",
      "Simulated a load cycle with closed-loop path following to the pile and unload point, and open-loop commands for boom lift, reversing, and bucket tilt.",
      "Automated braking tests in Stateflow® across forward and reverse speeds, boom angles, payloads, and uphill and downhill grades. The tests assumed the transmission disengaged during braking and ran without ABS.",
      "Sampled the edges of the operating range with a factorial design. Trained Gaussian process regression and ensemble tree models on 80% of the simulation data and compared them on the remaining 20%.",
    ],
    outcomes: [
      "Executed 720 braking simulations in 11 minutes on four cores, averaging about four seconds per test.",
      "Identified Gaussian process regression as the most accurate stopping-distance estimator on held-out data, based on RMSE and R².",
      "Validated virtual sensor performance in full-vehicle simulation and quantified how prediction quality scaled with sensor update rate.",
    ],
    cta: "Learn how we can help you build machine digital twins that size components, explore duty cycles, and train ML virtual sensors for advanced operator assistance.",
  },
];

export const getCaseStudyBySlug = (slug) =>
  caseStudies.find((study) => study.slug === slug);

/** Case studies tagged with a Services section title (industry or expertise). */
export const getCaseStudiesForKeyword = (keyword) => {
  const target = normalizeServiceKeyword(keyword).toLowerCase();
  return caseStudies.filter((study) =>
    study.keywords.some(
      (entry) => normalizeServiceKeyword(entry).toLowerCase() === target
    )
  );
};

export default caseStudies;
