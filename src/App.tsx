import ChatWidget from "./components/ChatWidget";

import React, { useState } from 'react';

const App: React.FC = () => {
  const [showChatPopup, setShowChatPopup] = useState(false);
  const [isWitsStoryVisible, setIsWitsStoryVisible] = useState(false); // <-- ADD THIS LINE

  const projects = [
    {
      title: "Intelligent Document Processor",
      description: "AI-powered system that extracts and analyzes data from documents using CV and NLP.",
      technologies: ["Python", "TensorFlow", "React", "Node.js"],
      status: "Completed"
    },
    {
      title: "Predictive Business Dashboard",
      description: "Real-time dashboard with predictive analytics for business intelligence.",
      technologies: ["React", "D3.js", "Python", "FastAPI"],
      status: "In Development"
    },
    {
      title: "Automation Workflow Engine",
      description: "Custom system that automates tasks across business applications.",
      technologies: ["Node.js", "TypeScript", "AWS", "Docker"],
      status: "Completed"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      {/* Floating AI Agent Button */}
      <button
        onClick={() => setShowChatPopup(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50"
        aria-label="AI Assistant"
      >
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-700">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold">NomoTech</div>
          <div className="hidden md:flex space-x-8">
            <a href="#services" className="hover:text-blue-400 transition-colors">Services</a>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
            <a href="#team" className="hover:text-blue-400 transition-colors">Team</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>
          <button className="bg-blue-600 px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
            Get Started
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
            NomoTech Solutions
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            Transforming complex challenges into elegant, intelligent solutions.
            We bridge the gap between data science and full-stack development.
          </p>
          <div className="space-x-4">
            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold text-lg transition-colors">
              View Our Work
            </button>
            <button className="border border-blue-400 text-blue-300 hover:bg-blue-400 hover:text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors">
              Start a Project
            </button>
          </div>
        </div>
      </section>

      {/* Our Edge Section - Now Entirely Collapsible */}
      <div className="text-center py-10 bg-gray-800">
        <button
          onClick={() => setIsWitsStoryVisible(!isWitsStoryVisible)}
          className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-lg font-medium hover:from-blue-700 hover:to-cyan-700 transition-all group mx-auto"
        >
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Behind our methodology: Research meets reality
          <svg className={`w-5 h-5 ml-2 transition-transform ${isWitsStoryVisible ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isWitsStoryVisible && (
          <section className="py-20 bg-gray-800 text-white animate-fadeIn">
            <div className="container mx-auto px-4">
              <h2 className="text-4xl font-bold text-center mb-16">Not Just Developers. <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">Strategic Innovators.</span></h2>

              <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                {/* Left Side - The Problem */}
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-red-400">The Traditional Way</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      <span>Builds what you ask for, not what you need.</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      <span>Views AI as a separate, costly add-on.</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      <span>Focuses on short-term fixes, not long-term vision.</span>
                    </li>
                  </ul>
                </div>

                {/* Right Side - The NomoTech Solution */}
                <div>
                  <h3 className="text-2xl font-bold mb-6 text-green-400">The NomoTech Way</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      <span>We architect intelligent systems that learn and adapt.</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      <span>AI is the core of every solution, not an afterthought.</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      <span>We future-proof your business for Industry 5.0.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Wits Story - Always visible when section is expanded */}
              <div className="text-center mt-16 max-w-2xl mx-auto">
                <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700 text-left">
                  <p className="text-gray-300">
                    <span className="text-blue-300 font-medium">Our Origin:</span> Our team met and honed our Enthusiasm.
                    We’re not just techies, we are problem-solvers shaped by research excellence, dedicated to building solutions that
                    We bring academic-level innovation to real-world business challenges, often implementing cutting-edge tech
                    before it becomes mainstream.
                  </p>
                  <p className="text-gray-400 text-sm mt-3">
                    Think of us as your bridge between theoretical brilliance and practical, market-ready solutions.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white text-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">AI & Data Solutions</h3>
              <p className="text-gray-600">Custom machine learning models, data analytics pipelines, and AI integration for your business needs.</p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Full-Stack Development</h3>
              <p className="text-gray-600">End-to-end web application development with modern frameworks and cloud infrastructure.</p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 mx-auto mb-6 bg-purple-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">System Architecture</h3>
              <p className="text-gray-600">Scalable and maintainable system design with focus on performance, security, and reliability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Future-Proofing Industries</h2>
          <p className="text-xl text-gray-400 text-center mb-16">We don't just build software; we build competitive advantages.</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {/* Healthcare Card */}
            <div className="group bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-500 transition-all hover:scale-105">
              <div className="w-12 h-12 mb-4 bg-blue-900 rounded-lg flex items-center justify-center group-hover:bg-blue-700 transition-colors">
                <svg className="w-6 h-6 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </div>
              <h3 className="font-bold mb-2">Healthcare</h3>
              <p className="text-sm text-gray-400">Predictive patient analytics, medical imaging AI, and automated diagnostics systems.</p>
            </div>

            {/* Finance Card */}
            <div className="group bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-green-500 transition-all hover:scale-105">
              <div className="w-12 h-12 mb-4 bg-green-900 rounded-lg flex items-center justify-center group-hover:bg-green-700 transition-colors">
                <svg className="w-6 h-6 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="font-bold mb-2">Finance</h3>
              <p className="text-sm text-gray-400">Fraud detection algorithms, automated trading systems, and risk assessment models.</p>
            </div>

            {/* Logistics Card */}
            <div className="group bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-yellow-500 transition-all hover:scale-105">
              <div className="w-12 h-12 mb-4 bg-yellow-900 rounded-lg flex items-center justify-center group-hover:bg-yellow-700 transition-colors">
                <svg className="w-6 h-6 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <h3 className="font-bold mb-2">Logistics</h3>
              <p className="text-sm text-gray-400">Route optimization AI, predictive supply chain management, and automated inventory systems.</p>
            </div>

            {/* Retail Card */}
            <div className="group bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-purple-500 transition-all hover:scale-105">
              <div className="w-12 h-12 mb-4 bg-purple-900 rounded-lg flex items-center justify-center group-hover:bg-purple-700 transition-colors">
                <svg className="w-6 h-6 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              </div>
              <h3 className="font-bold mb-2">Retail</h3>
              <p className="text-sm text-gray-400">Personalized recommendation engines, customer behavior prediction, and dynamic pricing systems.</p>
            </div>
          </div>
        </div>
      </section>
      {/* Our Process Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-gray-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">A Process Built for <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">Innovation</span></h2>

          <div className="flex flex-col md:flex-row gap-8 justify-between max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="text-center flex-1">
              <div className="w-16 h-16 mx-auto mb-4 bg-cyan-500 rounded-full flex items-center justify-center text-2xl font-bold">1</div>
              <h3 className="font-bold mb-2">Discover & Strategize</h3>
              <p className="text-sm text-gray-300">We analyze your business to identify AI opportunities you haven't even considered.</p>
            </div>

            {/* Step 2 */}
            <div className="text-center flex-1">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-500 rounded-full flex items-center justify-center text-2xl font-bold">2</div>
              <h3 className="font-bold mb-2">Prototype & Validate</h3>
              <p className="text-sm text-gray-300">We develop a working prototype, to validate the concept.</p>
            </div>

            {/* Step 3 */}
            <div className="text-center flex-1">
              <div className="w-16 h-16 mx-auto mb-4 bg-purple-500 rounded-full flex items-center justify-center text-2xl font-bold">3</div>
              <h3 className="font-bold mb-2">Develop & Integrate</h3>
              <p className="text-sm text-gray-300">Full-scale development with continuous AI training and integration into your workflow.</p>
            </div>

            {/* Step 4 */}
            <div className="text-center flex-1">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-500 rounded-full flex items-center justify-center text-2xl font-bold">4</div>
              <h3 className="font-bold mb-2">Evolve & Scale</h3>
              <p className="text-sm text-gray-300">Your system learns and improves over time, with us providing ongoing support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50 text-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 ${project.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                  {project.status}
                </div>
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-white text-gray-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-16">Our Team</h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Emmanuel */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full overflow-hidden">
                <img
                  src="/DownloadLinked.jpeg"
                  alt="Emmanuel Nkosi"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2">Emmanuel Nkosi</h3>
              <p className="text-blue-600 font-medium mb-4">Data Scientist</p>
              <p className="text-gray-600 mb-4">Bridging the gap between data theory and production-ready systems.</p>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Data Science</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Generative AI</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Full-Stack</span>
              </div>
            </div>

            {/* Laudwin */}
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full overflow-hidden">
                <img
                  src="/Laudwin.jpg"
                  alt="Laudwin Mojela"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2">Laudwin Mojela</h3>
              <p className="text-blue-600 font-medium mb-4">AI Engineer</p>
              <p className="text-gray-600 mb-4">Strong grounding in Computer Science and AI, applied to building scalable architectures and intelligent systems.</p>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Algorithms</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Backend</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Cloud</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Start Your Project</h2>
          <div className="max-w-2xl mx-auto">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-medium mb-2">Service Needed</label>
                <select
                  id="service"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a service</option>
                  <option value="ai">AI & Data Solutions</option>
                  <option value="web">Full-Stack Development</option>
                  <option value="system">System Architecture</option>
                  <option value="consulting">Technical Consulting</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Project Details</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe your project requirements..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-semibold"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <ChatWidget />

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">&copy; 2024 NomoTech Solutions. All rights reserved.</p>
          <p className="text-gray-500 text-sm mt-2">Built with cutting-edge technology and expertise</p>
        </div>
      </footer>
    </div>
  );
};

export default App;