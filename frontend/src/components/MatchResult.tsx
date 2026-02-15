'use client';

import React from 'react';

interface MatchResultProps {
  data: {
    similarity_score?: number;
    match_percentage?: number;
    matched_skills?: string[];
    missing_skills?: string[];
    matched_keywords?: string[];
    missing_keywords?: string[];
    total_keywords?: number;
  };
  type?: 'job' | 'keywords';
}

export default function MatchResult({ data, type = 'job' }: MatchResultProps) {
  return (
    <div className="space-y-6">
      {/* Match Score */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Match Score</h3>
        <div className="flex items-center justify-between">
          <span className="text-gray-700">Overall Match</span>
          <div className="flex items-center">
            <div className="w-48 bg-gray-200 rounded-full h-2 mr-3">
              <div
                className="bg-secondary h-2 rounded-full"
                style={{ width: `${data.match_percentage || 0}%` }}
              />
            </div>
            <span className="text-2xl font-bold text-secondary">
              {data.match_percentage || data.similarity_score || 0}%
            </span>
          </div>
        </div>
      </div>

      {/* Matched Skills */}
      {(data.matched_skills || data.matched_keywords) && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            ✅ Matched {type === 'job' ? 'Skills' : 'Keywords'}
          </h3>
          <div className="flex flex-wrap gap-2">
            {(data.matched_skills || data.matched_keywords || []).map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
          {(data.matched_skills || data.matched_keywords || []).length === 0 && (
            <p className="text-gray-500">No matches found</p>
          )}
        </div>
      )}

      {/* Missing Skills */}
      {(data.missing_skills || data.missing_keywords) && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            ❌ Missing {type === 'job' ? 'Skills' : 'Keywords'}
          </h3>
          <div className="flex flex-wrap gap-2">
            {(data.missing_skills || data.missing_keywords || []).map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
          {(data.missing_skills || data.missing_keywords || []).length === 0 && (
            <p className="text-gray-500">All requirements met!</p>
          )}
        </div>
      )}
    </div>
  );
}
