import { useEffect, useState } from "react";
import type { Candidate, Job } from "./types/index.ts";
import { getCandidateByEmail, getJobs } from "./services/api";
import JobList from "./components/JobList";

function App() {
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const email = "diegodavidalmiron17@gmail.com";

  useEffect(() => {
    const loadData = async () => {
      try {
        const [candidateData, jobsData] = await Promise.all([
          getCandidateByEmail(email),
          getJobs(),
        ]);

        setCandidate(candidateData);
        setJobs(jobsData);
      } catch (error) {
        console.error(error);
        setError(
          error instanceof Error
            ? error.message
            : "Error al cargar los datos. Por favor, intenta nuevamente."
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg font-medium text-gray-700">Cargando...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="max-w-md bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="max-w-md bg-white rounded-lg shadow-lg p-8 text-center">
          <p className="text-gray-600">No se encontraron datos del candidato.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow-xl rounded-2xl p-8 mb-6">
          <h1 className="text-4xl font-bold mb-2 text-center text-gray-800">
            Posiciones Abiertas
          </h1>
          <p className="text-center text-gray-600 mb-6">
            Hola, {candidate.firstName} {candidate.lastName}
          </p>
        </div>

        <JobList jobs={jobs} candidate={candidate} />
      </div>
    </div>
  );
}

export default App;