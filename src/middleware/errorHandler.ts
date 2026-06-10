// Placeholder for error handler middleware
export function errorHandler(err: Error, req: any, res: any, next: any): void {
  console.error('Error:', err.message);
  // stub response
  res.status(500).json({ error: 'Internal Server Error' });
}
