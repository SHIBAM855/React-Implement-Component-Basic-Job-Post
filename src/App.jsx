
import './App.css'
import Button from './Component/Button'
import LoginForm from './Component/LoginForm'

function App() {
  const jobs = [
    {
      companyName: "Tech Innovators Pvt Ltd",
      datePosted: "2025-11-03",
      post: "Java Backend Developer",
      tag1: "Spring Boot",
      tag2: "MySQL",
      pay: "₹6 LPA",
      location: "Pune, India",
    },
    {
      companyName: "NextGen Software Solutions",
      datePosted: "2025-10-30",
      post: "React Developer",
      tag1: "React.js",
      tag2: "JavaScript",
      pay: "₹5.5 LPA",
      location: "Bangalore, India",
    },
    {
      companyName: "CloudNova Technologies",
      datePosted: "2025-10-28",
      post: "Full Stack Developer",
      tag1: "Node.js",
      tag2: "MongoDB",
      pay: "₹7 LPA",
      location: "Hyderabad, India",
    },
    {
      companyName: "CodeCrafters Infotech",
      datePosted: "2025-11-01",
      post: "Frontend Developer",
      tag1: "HTML",
      tag2: "CSS",
      pay: "₹4.8 LPA",
      location: "Chennai, India",
    },
    {
      companyName: "SmartEdge Systems",
      datePosted: "2025-10-25",
      post: "Python Developer",
      tag1: "Django",
      tag2: "REST API",
      pay: "₹6.2 LPA",
      location: "Delhi, India",
    },
    {
      companyName: "ByteBridge Pvt Ltd",
      datePosted: "2025-10-27",
      post: "Android Developer",
      tag1: "Kotlin",
      tag2: "Firebase",
      pay: "₹5 LPA",
      location: "Mumbai, India",
    },
    {
      companyName: "AIverse Labs",
      datePosted: "2025-11-02",
      post: "Machine Learning Engineer",
      tag1: "Python",
      tag2: "TensorFlow",
      pay: "₹9 LPA",
      location: "Pune, India",
    },
    {
      companyName: "SoftZen Technologies",
      datePosted: "2025-10-31",
      post: "Software Tester",
      tag1: "Selenium",
      tag2: "Java",
      pay: "₹4.5 LPA",
      location: "Noida, India",
    },
    {
      companyName: "CyberCore Solutions",
      datePosted: "2025-10-29",
      post: "DevOps Engineer",
      tag1: "Docker",
      tag2: "AWS",
      pay: "₹8 LPA",
      location: "Pune, India",
    },
    {
      companyName: "DataVision Analytics",
      datePosted: "2025-11-03",
      post: "Data Analyst",
      tag1: "SQL",
      tag2: "Power BI",
      pay: "₹6.5 LPA",
      location: "Gurugram, India",
    },
  ];


  return (
    <>
      <h1 className="h1">Wellcome To my app</h1>
      {jobs.map((job, index) => (
        <Button key={index} companyName={job.companyName}  post={job.post} location={ job.location}/>
      ))}
      <LoginForm />
    </>
  );
}

export default App
