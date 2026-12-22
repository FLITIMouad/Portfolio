const paths = {
  terminal: "m4 5 7 7-7 7m9-1h8",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  external: "M5 19 19 5M6 5h13v13",
  down: "M12 4v16m-6-6 6 6 6-6",
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  mail: "M2 5h20v14H2zM2 6l10 7L22 6",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M19 5 5 19",
  plus: "M4 12h16M12 4v16",
  rotate: "M6 7C-2 10 1 17 12 17s14-7 6-10M9 14l3 3-3 3",
  code: "M7 6 1 12l6 6M17 6l6 6-6 6M14 3l-4 18",
  cloud: "M6 18h12a5 5 0 1 0-1-10A7 7 0 0 0 4 10a4 4 0 0 0 2 8Z",
  database: "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0Zm0 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
  display: "M2 4h20v13H2zM8 21h8m-4-4v4",
  check: "m5 12 4 4L19 6",
  layers: "m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  copy: "M9 9h12v12H9zM15 5V3H3v12h2",
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {name === "github" ? (
        <path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.63 22.41c.58.1.79-.25.79-.56v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.12 3.05.73.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.15c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .7Z"/>
      ) : name === "linkedin" ? (
        <path fill="currentColor" stroke="none" fillRule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm1 8v11h3.5V9Zm3.8-3.4a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM10 9v11h3.4v-5.6c0-3.2 3.9-3.4 3.9 0V20h3.4v-6.7c0-5.7-5.3-5.4-7.3-3V9Z"/>
      ) : <path d={paths[name]} />}
    </svg>
  );
}
