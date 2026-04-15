// Please don't change the pre-written code

export class customErrorHandler extends Error {
  constructor(statusCode, errMessage) {
    super(errMessage);
    this.statusCode = statusCode;
  }
}

export const errorHandlerMiddleware = (err, req, res, next) => {
  // i) Check if the error is a custom error thrown intentionally
  if (err instanceof customErrorHandler) {
    // ii) Capture intentionally thrown errors with customized status codes and messages
    return res.status(err.statusCode).send(err.message);
  }

  // iii) Logic for unhandled/generic errors
  // Default to 500 status code and the required user-friendly error message
  res.status(500).send("Oops! Something went wrong... Please try again later!");
};