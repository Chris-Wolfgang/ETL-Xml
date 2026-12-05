type: internal

The path-based pipeline factories now read and write through the memory-based `ReadAsync` / `WriteAsync` overloads and close the file asynchronously on `DisposeAsync` (net5.0 and later).
