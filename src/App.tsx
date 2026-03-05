import { useState, useEffect } from 'react';
import { ChevronDown, Target, TrendingUp, Mail, Menu, Phone, Linkedin, Award, Users, Lightbulb, Rocket, ExternalLink, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'projects', 'skills', 'certifications', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "Data professional with experience building end-to-end analytics and AI systems from KPI definition and stakeholder reporting to cloud-native data pipelines and production ML/GenAI services. Skilled in Python, SQL, Spark/Databricks, Azure/AWS, FastAPI/Spring Boot, and Power BI/Tableau, delivering GenAI/RAG platforms, dashboards, and predictive insights at scale.";

  const experience = [
    {
      company: "University of Southern California",
      role: "Data Scientist",
      location: "Los Angeles, CA",
      dates: "Jan. 2025 – Present",
      highlights: [
        "Partnered with USC Grad Admissions stakeholders to define KPIs and reporting requirements, translating business questions into validated metrics, dashboards, and data storytelling for decision making across recruitment and enrollment.",
        "Designed and deployed an end-to-end NLP/RAG analytics platform using Python, FastAPI, LLMs, embeddings, and vector search, converting natural language queries into KPI ready insights and interactive dashboards, reducing insight turnaround by 95%.",
        "Engineered scalable, fault tolerant pipelines using Azure Data Factory, Databricks (PySpark/SQL), Delta Lake (Medallion), and UDF standardization, processing 200K+ records across 800+ universities to produce analytics-ready datasets.",
        "Delivered recurring reporting cadences (weekly/monthly) via Power BI and Excel using Power BI, DAX, SQL, and Microsoft Excel, enabling cohort analysis, forecasting, and narrative driven reporting for 25+ stakeholders across India and the US."
      ]
    },
    {
      company: "Coursistant",
      role: "Software Engineer Intern",
      location: "Remote",
      dates: "Jan. 2025 – May. 2025",
      highlights: [
        "Built and deployed AI driven personalization and recommendation features using NLP, embeddings, and deep learning models (TensorFlow/PyTorch), improving content relevance and user engagement by ~30% through data driven optimization.",
        "Developed end-to-end ML pipelines covering preprocessing, EDA, feature engineering, model training, and inference, serving predictions via Python based APIs (FastAPI/Spring Boot) with sub 200ms latency.",
        "Applied MLOps practices including model versioning, experiment tracking (MLflow), monitoring, and CI/CD automation, reducing model degradation and production failures by ~25% while enabling reliable iteration."
      ]
    },
    {
      company: "Koantek",
      role: "Data Engineer",
      location: "Hyderabad, India",
      dates: "Jun. 2022 – Dec. 2023",
      highlights: [
        "Optimized batch data processing for retail datasets using Apache Spark, Azure Data Factory, Synapse Analytics, and Power BI, driving a 13% revenue increase and $60K in annual cost savings.",
        "Designed a relational data model and integrated transactions and account entities using T-SQL with SCD Type 2, improving data processing efficiency by 7% while supporting analysis of 1M+ monthly transactions.",
        "Orchestrated an AWS based real-time lead scoring pipeline using Kafka/Kinesis, S3, Redshift, and MLflow for experiment tracking and model versioning, accelerating AI/ML personalization and speeding iteration from training to deployment.",
        "Implemented data governance and automated ETL pipelines using Spark, Databricks, and Delta Lake, integrating data quality checks, lineage tracking, and incremental history stitching to process 3TB+ datasets.",
        "Led a team of 5 engineers to deliver a real-time ETL pipeline for a media client using Airflow, Kafka, S3, Redshift, and CI/CD, reducing processing time by 10% and improving data accuracy by 4%."
      ]
    },
    {
      company: "Caelius Consulting",
      role: "Data Engineer",
      location: "Mohali, India",
      dates: "Nov. 2021 – May. 2022",
      highlights: [
        "Migrated 500+ GB of data from Google BigQuery to Azure using Azure Data Factory and Synapse, implementing Azure Key Vault secret scoping to strengthen security and stabilize production reporting.",
        "Executed concurrency and load testing for the Sigma BI connector, validating 95% uptime targets and improving interactive analytics stability under high traffic conditions."
      ]
    }
  ];

  const projects = [
    {
      title: "DealRadar AI",
      subtitle: "Real-Estate Intelligence & Deal Scoring Platform",
      category: "GenAI/ML Platform",
      introduction: "Built a real-estate intelligence platform using Next.js + Clerk + Neon (Postgres) + Prisma, ingesting 200k Socrata permit records (NYC/LA/Chicago) and FRED macro signals into a normalized warehouse to power low-latency search, dashboards, and data APIs.",
      problem: "Real estate professionals need intelligent deal scoring and ranking to identify high-value opportunities across multiple markets with explainable insights.",
      objective: "Create an AI-powered platform that ingests permit data and macro signals to deliver actionable, explainable deal insights with ML-driven scoring.",
      methodology: [
        "Built full-stack platform using Next.js + Clerk + Neon (Postgres) + Prisma.",
        "Ingested 200k Socrata permit records from NYC/LA/Chicago plus FRED macro signals.",
        "Developed ML-driven deal scoring + ranking pipeline using PyTorch/TensorFlow with feature engineering.",
        "Productionized via versioned model artifacts + REST inference.",
        "Surfaced RAG-based explanations for actionable, explainable deal insights."
      ],
      results: [
        "Successfully ingested and normalized 200k+ permit records across major US cities.",
        "Delivered ML-driven deal scoring with explainable AI insights via RAG.",
        "Enabled low-latency search and interactive dashboards for real estate decision-making."
      ],
      conclusion: "Demonstrated end-to-end AI platform development combining real-time data ingestion, ML scoring, and explainable AI for real estate intelligence."
    },
    {
      title: "Adidas Sales Performance Analytics",
      subtitle: "Insights-Driven Decision Making (Tableau)",
      category: "Business Intelligence",
      introduction: "Created interactive Tableau dashboards analyzing multi-year Adidas sales across products and geographies, increasing KPI visibility by 30% and surfacing revenue trend drivers for business stakeholders.",
      problem: "Business stakeholders needed improved visibility into sales performance trends and revenue drivers across products and geographies.",
      objective: "Increase KPI visibility by 30% and automate sales reporting to reduce manual effort.",
      methodology: [
        "Created interactive Tableau dashboards analyzing multi-year Adidas sales data.",
        "Analyzed performance across products and geographies.",
        "Automated sales reporting using calculated fields, filters, and parameters."
      ],
      results: [
        "Increased KPI visibility by 30% for business stakeholders.",
        "Surfaced revenue trend drivers through interactive visualizations.",
        "Reduced manual reporting effort by 40% through automation.",
        "Accelerated recurring performance tracking capabilities."
      ],
      conclusion: "Showcased ability to translate business needs into actionable BI solutions that drive stakeholder decision-making."
    },
    {
      title: "Healthcare Data Governance & ETL Optimization",
      subtitle: "Azure-based Clinical Data Pipeline",
      category: "Data Engineering",
      introduction: "Architected an Azure ETL pipeline using Data Factory, Databricks, and Delta Lake to ingest and clean claims, EMR, and API data, reducing data latency by 35% and enabling monthly analytics refresh cycles.",
      problem: "Healthcare organizations need HIPAA-aligned, audit-ready data pipelines with reduced latency for clinical and financial reporting.",
      objective: "Reduce data latency by 35% while implementing governance controls for HIPAA-aligned reporting.",
      methodology: [
        "Architected Azure ETL pipeline using Data Factory, Databricks, and Delta Lake.",
        "Ingested and cleaned claims, EMR, and API data sources.",
        "Implemented governance controls including data validation and lineage tracking.",
        "Established role-based access controls for security compliance."
      ],
      results: [
        "Reduced data latency by 35% through optimized pipeline architecture.",
        "Enabled monthly analytics refresh cycles for timely reporting.",
        "Implemented HIPAA-aligned governance and audit-ready workflows.",
        "Established data validation and lineage tracking for quality assurance."
      ],
      conclusion: "Delivered enterprise-grade healthcare data infrastructure balancing performance optimization with strict regulatory compliance."
    }
  ];

  const skillCategories = [
    {
      icon: Target,
      title: 'Programming & Data',
      skills: ['Python', 'SQL', 'Scala', 'Apache Spark', 'PySpark', 'Pandas', 'NumPy']
    },
    {
      icon: TrendingUp,
      title: 'ML/AI',
      skills: ['scikit-learn', 'TensorFlow', 'PyTorch', 'NLP', 'LLMs', 'RAG', 'Embeddings', 'Vector Search']
    },
    {
      icon: Users,
      title: 'Cloud Platforms',
      skills: ['AWS (S3, Glue, Lambda, Redshift, Athena, EMR, Kinesis)', 'Azure (Data Factory, Synapse, Data Lake)', 'GCP (BigQuery, Pub/Sub, Dataflow)']
    },
    {
      icon: Lightbulb,
      title: 'Data Engineering',
      skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Cassandra', 'DynamoDB', 'Azure SQL', 'Amazon S3', 'ETL/ELT', 'Apache Airflow', 'dbt', ]
    }
  ];

  const certifications = [
    'No certifications listed'
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="flex items-center justify-between">

            {/* Logo */}
            <div className="text-xl md:text-2xl font-display text-black tracking-wide">
              TUSHAR KAUSHIK
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                      ? "text-black font-medium"
                      : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">

              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}

            </div>
          )}

        </div>
      </nav>


      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="mb-12">
              <img 
                src="images/image.png"
                alt="Tushar Kaushik"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-display text-black mb-6 tracking-wide">
              TUSHAR KAUSHIK
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
            Data Scientist | ML/AI Engineer | Cloud Data Platforms
            </div>
            <div className="text-sm uppercase tracking-[0.3em] text-brown/80 mb-1">
              LOS ANGELES, CA, USA · HYBRID/REMOTE READY
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button 
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                📊 VIEW EXPERIENCE
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                📬 CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'DATA PROCESSED', value: '200K+', detail: 'University Records' },
              { label: 'INSIGHT TURNAROUND', value: '95%', detail: 'Reduction with RAG' },
              { label: 'COST SAVINGS', value: '$60K', detail: 'Annual Savings' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown 
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Data professional specializing in end-to-end analytics and AI systems, from KPI definition to cloud-native pipelines and production ML/GenAI services.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Target,
                title: 'GenAI & RAG Platforms',
                detail: 'Designed and deployed NLP/RAG analytics platforms using FastAPI, LLMs, and vector search, reducing insight turnaround by 95%.'
              },
              {
                icon: Rocket,
                title: 'Cloud Data Engineering',
                detail: 'Engineered scalable pipelines using Azure Data Factory, Databricks, Spark, and Delta Lake, processing 200K+ records and 3TB+ datasets.'
              },
              {
                icon: Lightbulb,
                title: 'ML/MLOps at Scale',
                detail: 'Built production ML pipelines with TensorFlow/PyTorch, MLflow tracking, and CI/CD automation, improving engagement by 30% and reducing failures by 25%.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Building data platforms, ML systems, and analytics solutions across education, retail, and consulting sectors.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} · {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              GenAI platforms, business intelligence solutions, and healthcare data engineering projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>
                <div className="mt-4 flex items-center text-brown hover:text-black transition-colors">
                  <span className="text-sm font-light">View Details</span>
                  <ExternalLink className="w-4 h-4 ml-2" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in implementation details or architecture diagrams?
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for technical documentation.
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button 
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Full-stack data science, ML/AI engineering, and cloud-native data platforms
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            <div className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-display text-black tracking-wide">University of Southern California</h3>
                  <p className="text-brown font-medium">Master of Science · Applied Data Science</p>
                </div>
                <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                  Los Angeles, CA, USA · Jan. 2024 – Dec. 2025
                </div>
              </div>
              <p className="text-brown leading-relaxed font-light">
                Advanced training in applied data science, machine learning, and big data systems.
              </p>
            </div>
            <div className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-display text-black tracking-wide">Chitkara University</h3>
                  <p className="text-brown font-medium">Bachelor of Engineering · Computer Science</p>
                </div>
                <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                  Rajpura, India · Aug. 2018 – Jun. 2022
                </div>
              </div>
              <p className="text-brown leading-relaxed font-light">
                Foundation in computer science, algorithms, data structures, and software engineering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display mb-8 tracking-wide">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's discuss data platforms, ML systems, or GenAI implementations.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a 
                href="tel:+12132844907"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1 (213) 284-4907
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a 
                href="https://www.linkedin.com/in/tushar-kaushik-493a8115a/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a 
                href="mailto:tushkaushik24@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                tushkaushik24@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2025 Tushar Kaushik · Data Science & AI Engineering.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;