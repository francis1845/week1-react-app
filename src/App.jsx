import TechCard from "./components/TechCard"
import Footer from "./components/Footer"

const technologies = [
  {
    id:1,
    name:"React",
    category:"UI Library",
    description:"Builds user interfaces from reusable components.", 

  },
  {
    id:2,
    name:"Vite",
    category:"Build tool",
    description:"Runs a fast dev server and bundles the app for production.",

  },
  {
    id:3,
    name:"Vercel",
    category:"Hosting",
    description:"Builds the app from GitHub and serves it from a global CDN.",

  },
  {
    id:4,
    name:"HTTP/3",
    category:"Transport protocol",
    description:"uRns over QUIC and UDP to reduce connection setup latency and prevent head-of-line blocking across streams.",

  },
];


function App() {
  return (
    <main className="container">
      <h1>Web Technologies I am learning</h1>
      {technologies.map((tech) => (
        <TechCard 
          key={tech.id}
          name={tech.name}
          category={tech.category}
          description={tech.description}
        />
      ))}
      <Footer
        name="Summer Francis A. Forteza"
      />
    </main>
  );
}

export default App
