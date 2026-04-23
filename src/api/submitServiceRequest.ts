import type { FormData } from "../types/form";

export async function submitServiceRequest(
  payload: FormData,
): Promise<{ success: boolean; requestId: string }> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (payload.zipCode === "00000") {
        reject(new Error("Unable to submit request right now. Please try again."));
        return;
      }

      resolve({
        success: true,
        requestId: `SR-${Math.floor(10000 + Math.random() * 90000)}`,
      });
    }, 1200);
  });
}