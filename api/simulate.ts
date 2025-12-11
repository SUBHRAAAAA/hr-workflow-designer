import { SimulationResponse } from "../types/workflow";

export async function simulateWorkflow(payload: any): Promise<SimulationResponse> {
  const res = await fetch("/api/simulate", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return res.json();
}
