import { useState } from "react";
import type { Job, Candidate } from "../types/index.ts";
import { applyToJob } from "../services/api";

interface Props {
  jobs: Job[];
  candidate: Candidate;
}

const JobList: React.FC<Props> = ({ jobs, candidate }) => {
  const [repoUrls, setRepoUrls] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState<string | null>(null);
  const [successJobs, setSuccessJobs] = useState<Set<string>>(new Set());
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (jobId: string, value: string) => {
    setRepoUrls((prev) => ({
      ...prev,
      [jobId]: value,
    }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[jobId];
      return newErrors;
    });
  };

  const isValidGitHubUrl = (url: string): boolean => {
    const githubPattern = /^https?:\/\/(www\.)?github\.com\/[\w-]+\/[\w.-]+\/?$/;
    return githubPattern.test(url);
  };

  const handleSubmit = async (jobId: string) => {
    const repoUrl = repoUrls[jobId]?.trim();
    
    if (!repoUrl) {
      setErrors((prev) => ({
        ...prev,
        [jobId]: "Por favor, ingresa la URL de tu repositorio",
      }));
      return;
    }

    if (!isValidGitHubUrl(repoUrl)) {
      setErrors((prev) => ({
        ...prev,
        [jobId]: "Por favor, ingresa una URL válida de GitHub",
      }));
      return;
    }

    setSubmitting(jobId);
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[jobId];
      return newErrors;
    });

    try {
      const result = await applyToJob({
        uuid: candidate.uuid,
        jobId,
        candidateId: candidate.candidateId,
        applicationId: candidate.applicationId,
        repoUrl,
      });

      if (result.ok) {
        setSuccessJobs((prev) => new Set(prev).add(jobId));
      }
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        [jobId]:
          error instanceof Error
            ? error.message
            : "Error al enviar la aplicación. Intenta nuevamente.",
      }));
    } finally {
      setSubmitting(null);
    }
  };

  if (jobs.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No hay posiciones disponibles en este momento.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {jobs.map((job) => {
        const isSuccess = successJobs.has(job.id);
        const isSubmitting = submitting === job.id;
        const errorMsg = errors[job.id];

        return (
          <div
            key={job.id}
            className={`border rounded-xl p-6 shadow-sm transition ${
              isSuccess
                ? "bg-green-50 border-green-300"
                : "bg-white hover:shadow-md"
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800">
                {job.title}
              </h3>
              {isSuccess && (
                <span className="text-green-600 text-2xl">✓</span>
              )}
            </div>

            {isSuccess ? (
              <div className="bg-green-100 border border-green-300 rounded-lg p-4 text-green-800">
                <p className="font-medium">¡Aplicación enviada exitosamente!</p>
                <p className="text-sm mt-1">
                  Tu postulación ha sido recibida correctamente.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL del repositorio de GitHub
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/tu-usuario/tu-repo"
                    value={repoUrls[job.id] || ""}
                    onChange={(e) => handleChange(job.id, e.target.value)}
                    className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 transition ${
                      errorMsg
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    disabled={isSubmitting}
                  />
                  {errorMsg && (
                    <p className="text-red-500 text-sm mt-2">{errorMsg}</p>
                  )}
                </div>

                <button
                  onClick={() => handleSubmit(job.id)}
                  disabled={!repoUrls[job.id] || isSubmitting}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Enviando...
                    </span>
                  ) : (
                    "Enviar postulación"
                  )}
                </button>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default JobList;