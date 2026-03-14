export type ProblemDetails = {
  title?: string;
  detail?: string;
  status?: number;
  errors?: Record<string, string[]>;
};

export class ApiError extends Error {
  readonly status: number;
  readonly problem?: ProblemDetails;

  constructor(status: number, message: string, problem?: ProblemDetails) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.problem = problem;
  }

  static fromResponse(status: number, payload: unknown) {
    if (isProblemDetails(payload)) {
      const message = payload.detail ?? payload.title ?? "Request failed.";
      return new ApiError(status, message, payload);
    }

    if (typeof payload === "string" && payload.trim().length > 0) {
      return new ApiError(status, payload);
    }

    return new ApiError(status, `Request failed with status ${status}.`);
  }
}

function isProblemDetails(value: unknown): value is ProblemDetails {
  return typeof value === "object" && value !== null;
}

export function getErrorMessage(error: unknown, fallbackMessage: string) {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return fallbackMessage;
}

export function getValidationMessages(problem?: ProblemDetails) {
  if (!problem?.errors) {
    return [];
  }

  return Object.entries(problem.errors).flatMap(([field, messages]) =>
    messages.map((message) => `${field}: ${message}`)
  );
}
