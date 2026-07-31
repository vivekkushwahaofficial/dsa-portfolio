import type { Problem } from "@/types/problem";

export type ProviderDiagnostic = {
  path?: string;
  message: string;
  severity: "warning" | "error";
};

export type ProviderResult = {
  problems: Problem[];
  diagnostics: ProviderDiagnostic[];
};

export interface ProblemProvider {
  readonly name: string;
  listProblems(): Promise<ProviderResult>;
}
