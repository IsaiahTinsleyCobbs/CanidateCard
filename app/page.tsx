"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { mockCandidates } from "./data/mockCanidates";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCandidates = useMemo(() => {
    if (!searchQuery.trim()) return mockCandidates;

    const query = searchQuery.toLowerCase();
    return mockCandidates.filter(
      (candidate) =>
        candidate.name.toLowerCase().includes(query) ||
        candidate.party.toLowerCase().includes(query) ||
        candidate.position.toLowerCase().includes(query) ||
        candidate.bio.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Election 2026
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Meet the candidates running for office
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl">
            <input
              type="text"
              placeholder="Search by name, party, or position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <svg
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Found {filteredCandidates.length} candidate{filteredCandidates.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Candidate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCandidates.map((candidate) => (
            <div
              key={candidate.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Card Header with Photo */}
              <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
                <Image
                  src={candidate.photo}
                  alt={candidate.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Card Content */}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {candidate.name}
                </h2>
                
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-sm font-semibold text-blue-700 bg-blue-100 dark:text-blue-300 dark:bg-blue-900 rounded-full mr-2">
                    {candidate.party}
                  </span>
                  <span className="inline-block px-3 py-1 text-sm font-semibold text-purple-700 bg-purple-100 dark:text-purple-300 dark:bg-purple-900 rounded-full">
                    {candidate.position}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                  {candidate.bio}
                </p>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-4">
                  <p className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">
                    "{candidate.campaign.slogan}"
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {candidate.stats.votes.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Votes</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {candidate.stats.donors.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Donors</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      ${(candidate.stats.totalRaised / 1000000).toFixed(2)}M
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Raised</p>
                  </div>
                </div>

                {/* Contact Links */}
                <div className="flex gap-2">
                  <Link
                    href={`/candidate/${candidate.id}`}
                    className="flex-1 text-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    View Details
                  </Link>
                  <a
                    href={candidate.campaign.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    Website
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCandidates.length === 0 && (
          <div className="text-center py-16">
            <svg
              className="mx-auto h-12 w-12 text-gray-400 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No candidates found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search terms
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
