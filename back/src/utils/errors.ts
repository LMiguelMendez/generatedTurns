export class ValidationError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.name = "ValidationError";
    this.statusCode = statusCode;
  }
}
