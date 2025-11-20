import React, { useState } from 'react';
import { FileText, Download, Sparkles, Loader2, Copy, Check } from 'lucide-react';

export default function AIResumeGenerator() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    skills: '',
    education: '',
    jobTitle: '',
    summary: ''
  });
  const [resume, setResume] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const generateResume = () => {
    setLoading(true);
    
    // Simulate AI generation with timeout
    setTimeout(() => {
      const resumeContent = `
═══════════════════════════════════════════════════════════
                    ${formData.name.toUpperCase()}
═══════════════════════════════════════════════════════════

📧 ${formData.email} | 📱 ${formData.phone}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROFESSIONAL SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${formData.summary || `Highly motivated and results-driven ${formData.jobTitle} with proven expertise in delivering exceptional results. Strong problem-solving abilities and excellent communication skills. Passionate about leveraging technology to drive business success and create innovative solutions.`}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROFESSIONAL EXPERIENCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${formData.experience.split('\n').map(line => line.trim()).filter(line => line).map(line => `• ${line}`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TECHNICAL SKILLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${formData.skills.split(',').map(skill => skill.trim()).filter(skill => skill).map(skill => `✓ ${skill}`).join(' | ')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EDUCATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${formData.education.split('\n').map(line => line.trim()).filter(line => line).map(line => `🎓 ${line}`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

KEY ACHIEVEMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⭐ Demonstrated expertise in ${formData.jobTitle} with consistent delivery of high-quality results
⭐ Proven ability to work effectively in fast-paced environments
⭐ Strong analytical and problem-solving capabilities
⭐ Excellent team collaboration and communication skills

═══════════════════════════════════════════════════════════
          ATS-Optimized | Professional Format | ${new Date().getFullYear()}
═══════════════════════════════════════════════════════════
`;
      
      setResume(resumeContent);
      setLoading(false);
    }, 1500);
  };

  const downloadResume = () => {
    const element = document.createElement('a');
    const file = new Blob([resume], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${formData.name.replace(/\s+/g, '_')}_Resume.txt`;
    element.click();
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(resume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const fillSample = () => {
    setFormData({
      name: 'Rahul Kumar',
      email: 'rahul.kumar@email.com',
      phone: '+91 98765 43210',
      jobTitle: 'Full Stack Developer',
      summary: 'Passionate Full Stack Developer with 3+ years of experience building scalable web applications. Expert in React, Node.js, and modern web technologies.',
      experience: `Full Stack Developer at Tech Solutions Pvt Ltd (2021-Present)
Developed and maintained 15+ client projects using React and Node.js
Improved application performance by 40% through code optimization
Led a team of 3 junior developers on major project deliveries

Junior Developer at StartUp Inc (2020-2021)
Built responsive web applications using HTML, CSS, and JavaScript
Collaborated with cross-functional teams to deliver projects on time`,
      skills: 'React, Node.js, JavaScript, Python, MongoDB, SQL, Git, AWS, Docker, REST APIs, HTML5, CSS3, Agile, Problem Solving',
      education: `Bachelor of Technology in Computer Science
XYZ University, 2020
CGPA: 8.5/10

Certifications:
- AWS Certified Developer
- Full Stack Web Development (Udemy)`
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center py-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-purple-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Resume Generator
            </h1>
          </div>
          <p className="text-gray-600 text-lg">Create professional, ATS-friendly resumes instantly</p>
          <button
            onClick={fillSample}
            className="mt-3 text-sm text-purple-600 hover:text-purple-800 font-semibold underline"
          >
            ⚡ Try Sample Data (Demo ke liye)
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <FileText className="w-6 h-6 text-blue-600" />
              Your Information
            </h2>
            
            <div className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />
              
              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />
              
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />

              <input
                type="text"
                name="jobTitle"
                placeholder="Target Job Title (e.g., Software Engineer) *"
                value={formData.jobTitle}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />

              <textarea
                name="summary"
                placeholder="Professional Summary (Optional - AI will generate if empty)"
                value={formData.summary}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
              />
              
              <textarea
                name="experience"
                placeholder="Work Experience (har line mein ek point likho) *"
                value={formData.experience}
                onChange={handleChange}
                rows="5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
              />
              
              <textarea
                name="skills"
                placeholder="Skills (comma separated: Python, React, Leadership) *"
                value={formData.skills}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
              />
              
              <textarea
                name="education"
                placeholder="Education (har line mein ek degree) *"
                value={formData.education}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
              />

              <button
                onClick={generateResume}
                disabled={loading || !formData.name || !formData.email || !formData.jobTitle}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating AI Resume...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate AI Resume
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Resume Output */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <FileText className="w-6 h-6 text-purple-600" />
                Your Resume
              </h2>
              {resume && (
                <div className="flex gap-2">
                  <button
                    onClick={copyToClipboard}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <button
                    onClick={downloadResume}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              )}
            </div>

            <div className="bg-gray-50 rounded-lg p-6 min-h-[500px] max-h-[600px] overflow-y-auto border border-gray-200">
              {resume ? (
                <pre className="whitespace-pre-wrap text-xs text-gray-800 font-mono leading-relaxed">
                  {resume}
                </pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <FileText className="w-20 h-20 mb-4 opacity-50" />
                  <p className="text-center">Your AI-generated resume will appear here</p>
                  <p className="text-sm mt-2">Fill the form and click "Generate AI Resume"</p>
                  <p className="text-xs mt-4 text-purple-600">💡 Tip: Click "Try Sample Data" for quick demo</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow text-center border border-blue-100">
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="font-bold text-gray-800">Instant</h3>
            <p className="text-sm text-gray-600">Resume in 2 seconds</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center border border-purple-100">
            <div className="text-3xl mb-2">🎯</div>
            <h3 className="font-bold text-gray-800">ATS Ready</h3>
            <p className="text-sm text-gray-600">Passes all systems</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center border border-green-100">
            <div className="text-3xl mb-2">💼</div>
            <h3 className="font-bold text-gray-800">Professional</h3>
            <p className="text-sm text-gray-600">Industry standard</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center border border-orange-100">
            <div className="text-3xl mb-2">🆓</div>
            <h3 className="font-bold text-gray-800">100% Free</h3>
            <p className="text-sm text-gray-600">No signup needed</p>
          </div>
        </div>
      </div>
    </div>
  );