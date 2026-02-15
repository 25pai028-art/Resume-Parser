import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Resume Parser</h1>
          <div className="space-x-4">
            <Link href="/auth" className="px-4 py-2 text-primary hover:text-blue-700 font-medium">
              Sign In
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Advanced Resume Screening with AI
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Streamline your hiring process with our NLP-powered resume parser. Match candidates
          with job descriptions and extract key skills instantly.
        </p>

        <div className="space-x-4">
          <Link
            href="/dashboard"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-blue-700 font-bold text-lg transition"
          >
            Get Started
          </Link>
          <Link
            href="#features"
            className="inline-block px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-blue-50 font-bold text-lg transition"
          >
            Learn More
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Key Features</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Resume Parsing</h3>
              <p className="text-gray-600">
                Automatically extract skills, experience, and contact information from resumes in
                multiple formats.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Job Matching</h3>
              <p className="text-gray-600">
                Match resumes against job descriptions using advanced NLP and similarity scoring.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Keyword Search</h3>
              <p className="text-gray-600">
                Search resumes for specific skills and keywords to quickly find qualified
                candidates.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Tech Stack</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <h3 className="font-bold text-lg text-gray-900">Frontend</h3>
              <p className="text-gray-600 mt-2">Next.js, React, Tailwind CSS</p>
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">Backend</h3>
              <p className="text-gray-600 mt-2">Python, Flask, NLTK, spaCy</p>
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">Database</h3>
              <p className="text-gray-600 mt-2">Supabase (PostgreSQL)</p>
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">Deployment</h3>
              <p className="text-gray-600 mt-2">Vercel, Render, Supabase</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>&copy; 2024 Resume Parser. All rights reserved.</p>
      </footer>
    </div>
  );
}
