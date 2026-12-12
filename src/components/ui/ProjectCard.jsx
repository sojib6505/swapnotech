import React from 'react';
import { Link } from 'react-router-dom';

/**
 * ProjectCard - Displays a project/card with image, title, description and features.
 * Used in HomeProjectPackagesSection and PackagesPage to showcase projects.
 *
 * Props:
 *   pkg - Project package data object containing:
 *     - id: string unique identifier
 *     - title: string project title
 *     - description: string project description
 *     - features: array of string feature items (optional)
 *     - coverImage: object with url property (optional)
 *     - year: string (optional)
 *   animDelay - optional animation delay in seconds for staggered entrance
 *   className - optional additional CSS classes
 */
function ProjectCard({ pkg, animDelay = 0, className }) {
  const { title, description, features = [], coverImage, year } = pkg;

  return (
    <div
      className={`flex flex-col rounded-2xl border border-zinc-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-zinc-200/70 reveal ${className || ''}`},
      style={{ transitionDelay: `${animDelay}s` }}
    >
      {coverImage && (
        <div className="mb-5">
          <img
            src={coverImage.url}
            alt={title || 'Project'}
            loading="lazy"
            className="w-full h-48 rounded-xl object-cover mb-4"
          />
        </div>
      )}

      <h3 className="mb-2 text-sm font-bold leading-snug text-white transition-colors duration-300 group-hover:text-orange-400 sm:mb-3 sm:text-xl">
        {title}
      </h3>

      <p className="mb-3 text-[11px] leading-relaxed text-zinc-400 sm:mb-6 sm:text-sm">
        {description}
      </p>

      {features.length > 0 && (
        <ul className="mt-6 flex-1 space-y-3">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700">
              <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-orange-500 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M9 18c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3z" />
                  <path d="M7 21v-1a6 6 0 0 0-6-6H1a6 6 0 0 0-6 6v1c0 3.31 2.69 6 6 6a6 6 0 0 0 6-6z" />
                </svg>
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}

      {year && (
        <p className="text-xs text-zinc-500 mt-2">
          {year}
        </p>
      )}
    </div>
  );
}

ProjectCard.displayName = 'ProjectCard';

export default ProjectCard;