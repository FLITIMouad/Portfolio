// Add a public LinkedIn post URL, or an object with optional editorial details.
export const linkedInPosts = [
  {
    url: "https://www.linkedin.com/posts/mouad-fliti_dotnet-csharp-multithreading-ugcPost-7489296834226573312-24Iz/",
    article: "https://www.linkedin.com/pulse/how-does-single-cpu-core-execute-thousands-threads-mouad-fliti-nxnwe",
    title: "How does a single CPU core execute thousands of threads?",
    date: "2026-08-01",
    summary: "A database query can take milliseconds. What does the CPU do while your .NET application waits for the result?",
    preview: {
      title: "Sharing time on one core",
      paragraphs: [
        "Imagine three threads sharing one logical processor. Only one runs at a time. When the operating system switches threads, it saves the current thread’s state and restores the next one’s. That’s a context switch.",
        "In .NET, an asynchronous database call gives us another way to share time. If the result isn’t ready, await lets the method pause and frees the worker to handle other requests.",
      ],
      example: {
        title: "Follow a .NET database request",
        steps: [
          {
            label: "1. Query",
            title: "T1 sends a query",
            text: "A customer opens their order history. Thread T1 starts an asynchronous database query, then returns to the thread pool when the method pauses at await.",
          },
          {
            label: "2. Wait",
            title: "T2 handles another request",
            text: "While the database looks up the orders, the processor runs T2 to prepare another customer’s response. The first request is still in progress.",
          },
          {
            label: "3. Resume",
            title: "T3 finishes the response",
            text: "The orders arrive. In this example, T3 picks up the rest of the method and formats the result. The original thread, T1, could also have resumed it.",
          },
        ],
      },
    },
    tags: [".NET", "C#", "Multithreading"],
    artwork: "threads",
  },
];
