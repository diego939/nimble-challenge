import type { Candidate, Job, ApplyBody } from "../types/index.ts";

const BASE_URL = import.meta.env.VITE_BASE_URL as string;

export const getCandidateByEmail = async (
  email: string
): Promise<Candidate> => {
  try {
    const res = await fetch(
      `${BASE_URL}/api/candidate/get-by-email?email=${encodeURIComponent(email)}`
    );

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(
        `Error al obtener candidato (${res.status}): ${errorText || "Error desconocido"}`
      );
    }

    return res.json();
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("Error de red al obtener candidato");
  }
};

export const getJobs = async (): Promise<Job[]> => {
  try {
    const res = await fetch(`${BASE_URL}/api/jobs/get-list`);

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(
        `Error al obtener posiciones (${res.status}): ${errorText || "Error desconocido"}`
      );
    }

    return res.json();
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("Error de red al obtener posiciones");
  }
};

export const applyToJob = async (
  body: ApplyBody
): Promise<{ ok: boolean }> => {
  try {
    const res = await fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(
        `Error al aplicar (${res.status}): ${errorText || "Error desconocido"}`
      );
    }

    return res.json();
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("Error de red al enviar aplicación");
  }
};