'use client';

import React, { useState } from 'react';
import { resumeAPI } from '@/lib/api';
import FileUpload from '@/components/FileUpload';
import MatchResult from '@/components/MatchResult';
import toast from 'react-hot-toast';

interface MatchData {
  similarity_score?: number;
  match_percentage?: number;
  matched_skills?: string[];
  missing_skills?: string[];
}

export default function Dashboard() {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [keywords, setKeywords] = useState('');
  const [matchData, setMatchData] = useState<MatchData | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'job' | 'keywords'>('job');

  const handleFileUpload = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      const response = await resumeAPI.parseResume(formData);
      setResumeText(response.data.data.raw_text);
      toast.success('Resume uploaded successfully!');
    } catch (error) {
      toast.error('Failed to upload resume');
    } finally {
      setLoading(false);
    }
  };

  const handleMatchWithJob = async () => {
    if (!resumeText || !jobDescription) {
      toast.error('Please provide both resume and job description');
      return;
    }

    try {
      setLoading(true);
      const response = await resumeAPI.matchWithJob(resumeText, jobDescription);
      setMatchData(response.data.data);
      toast.success('Matching completed!');
    } catch (error) {
      toast.error('Failed to match resume with job description');
    } finally {
      setLoading(false);
    }
  };

  const handleMatchWithKeywords = async () => {
    if (!resumeText || !keywords) {
      toast.error('Please provide both resume and keywords');
      return;
    }

    const keywordsList = keywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);

    if (keywordsList.length === 0) {
      toast.error('Please enter at least one keyword');
      return;
    }

    try {
      setLoading(true);
      const response = await resumeAPI.matchWithKeywords(resumeText, keywordsList);
      setMatchData(response.data.data);
      toast.success('Matching completed!');
    } catch (error) {
      toast.error('Failed to match resume with keywords');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Resume Parser</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Input */}
          <div className="space-y-6">
            {/* Resume Upload */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Resume</h2>
              <FileUpload onFileSelect={handleFileUpload} />
              
              {/* Or paste text directly */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Or paste resume text directly:
                </label>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste your resume text here..."
                  className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
              
              {resumeText && (
                <div className="mt-4 p-4 bg-gray-50 rounded border border-gray-200 max-h-64 overflow-y-auto">
                  <p className="text-sm text-gray-700">{resumeText.substring(0, 500)}...</p>
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className="flex space-x-4 border-b border-gray-300">
              <button
                onClick={() => setActiveTab('job')}
                className={`px-4 py-2 font-medium border-b-2 transition ${
                  activeTab === 'job'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-700 hover:text-primary'
                }`}
              >
                Match with Job
              </button>
              <button
                onClick={() => setActiveTab('keywords')}
                className={`px-4 py-2 font-medium border-b-2 transition ${
                  activeTab === 'keywords'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-700 hover:text-primary'
                }`}
              >
                Match with Keywords
              </button>
            </div>

            {/* Job Description Tab */}
            {activeTab === 'job' && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Job Description</h2>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description here..."
                  className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
                <button
                  onClick={handleMatchWithJob}
                  disabled={loading}
                  className="mt-4 w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium transition"
                >
                  {loading ? 'Analyzing...' : 'Match Resume'}
                </button>
              </div>
            )}

            {/* Keywords Tab */}
            {activeTab === 'keywords' && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Keywords</h2>
                <textarea
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder="Enter keywords separated by commas (e.g., Python, React, AWS)"
                  className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
                <button
                  onClick={handleMatchWithKeywords}
                  disabled={loading}
                  className="mt-4 w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium transition"
                >
                  {loading ? 'Analyzing...' : 'Match Keywords'}
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Results */}
          <div className="bg-white rounded-lg shadow p-6 sticky top-6 h-fit max-h-[calc(100vh-3rem)] overflow-y-auto">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Results</h2>
            {matchData ? (
              <MatchResult data={matchData} type={activeTab} />
            ) : (
              <div className="text-center py-12 text-gray-500">
                <p>Results will appear here after matching</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
