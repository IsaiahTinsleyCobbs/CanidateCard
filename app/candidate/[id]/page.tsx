"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { mockCandidates, mockVotes, mockDonors } from "@/app/data/mockCanidates";

export default function CandidatePage() {
  const params = useParams();
  const candidateId = params.id as string;

  const candidate = mockCandidates.find((c) => c.id === candidateId);
  const candidateVotes = mockVotes.filter((v) => v.candidateId === candidateId);
  const candidateDonors = mockDonors.filter((d) => d.candidateId === candidateId);

  if (!candidate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Candidate Not Found
          </h1>
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            ← Back to all candidates
          </Link>
        </div>
      </div>
    );
  }

  const totalDonationAmount = candidateDonors.reduce(
    (sum, donor) => sum + donor.amount,
    0
  );
  const recurringDonors = candidateDonors.filter((d) => d.recurring).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 mb-6"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to all candidates
        </Link>

        {/* Candidate Header */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="md:flex">
            <div className="md:flex-shrink-0 relative h-64 md:h-auto md:w-64 bg-gradient-to-br from-blue-500 to-purple-600">
              <Image
                src={candidate.photo}
                alt={candidate.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-sm font-semibold text-blue-700 bg-blue-100 dark:text-blue-300 dark:bg-blue-900 rounded-full mr-2">
                  {candidate.party}
                </span>
                <span className="inline-block px-3 py-1 text-sm font-semibold text-purple-700 bg-purple-100 dark:text-purple-300 dark:bg-purple-900 rounded-full">
                  {candidate.position}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {candidate.name}
              </h1>
              <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold mb-4">
                "{candidate.campaign.slogan}"
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {candidate.bio}
              </p>
              <div className="flex gap-3">
                <a
                  href={candidate.campaign.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                >
                  Visit Website
                </a>
                <a
                  href={`mailto:${candidate.campaign.email}`}
                  className="px-6 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg font-medium transition-colors"
                >
                  Contact Campaign
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {candidate.stats.votes.toLocaleString()}
            </div>
            <div className="text-gray-600 dark:text-gray-400 font-medium">
              Total Votes
            </div>
            <div className="mt-4 text-sm text-gray-500 dark:text-gray-500">
              {candidateVotes.length} votes recorded
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
              ${candidate.stats.totalRaised.toLocaleString()}
            </div>
            <div className="text-gray-600 dark:text-gray-400 font-medium">
              Total Raised
            </div>
            <div className="mt-4 text-sm text-gray-500 dark:text-gray-500">
              ${totalDonationAmount.toLocaleString()} from {candidateDonors.length} donors
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              {candidate.stats.donors.toLocaleString()}
            </div>
            <div className="text-gray-600 dark:text-gray-400 font-medium">
              Total Donors
            </div>
            <div className="mt-4 text-sm text-gray-500 dark:text-gray-500">
              {recurringDonors} recurring donors
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Donors */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Recent Donors
            </h2>
            {candidateDonors.length > 0 ? (
              <div className="space-y-3">
                {candidateDonors
                  .sort(
                    (a, b) =>
                      new Date(b.date).getTime() - new Date(a.date).getTime()
                  )
                  .slice(0, 10)
                  .map((donor) => (
                    <div
                      key={donor.id}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {donor.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(donor.date).toLocaleDateString()}
                          {donor.recurring && (
                            <span className="ml-2 text-xs px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full">
                              Recurring
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-lg font-bold text-green-600 dark:text-green-400">
                        ${donor.amount.toLocaleString()}
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-400">
                No donor data available
              </p>
            )}
          </div>

          {/* Recent Votes */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Recent Votes
            </h2>
            {candidateVotes.length > 0 ? (
              <div className="space-y-3">
                {candidateVotes
                  .sort(
                    (a, b) =>
                      new Date(b.timestamp).getTime() -
                      new Date(a.timestamp).getTime()
                  )
                  .slice(0, 10)
                  .map((vote) => (
                    <div
                      key={vote.id}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {vote.location}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(vote.timestamp).toLocaleString()}
                        </div>
                      </div>
                      <div className="text-sm px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full">
                        {vote.voterId}
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-400">
                No vote data available
              </p>
            )}
          </div>
        </div>

        {/* Donation Summary */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Donation Summary
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {candidateDonors.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Total Donors
              </div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ${Math.round(totalDonationAmount / candidateDonors.length || 0)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Avg Donation
              </div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ${Math.max(...candidateDonors.map((d) => d.amount), 0)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Largest Gift
              </div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {recurringDonors}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Recurring
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
