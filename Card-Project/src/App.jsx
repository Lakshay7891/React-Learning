import React from "react";
import Card from "./components/Card";

const App = () => {
  const jobs = [
    {
      logo: "https://imgs.search.brave.com/oT2yGQsI2IxiRXtIQI96DSe0B-FPJ5p4VROWiiShCww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZmluZXByaW50YXJ0/LmNvbS9pbWFnZXMv/YmxvZy9hbWF6b24t/bG9nby9hbWF6b25f/bG9nb19oaXN0b3J5/XzUuanBn",
      companyName: "Amazon",
      jobPostedDate: "5 days ago",
      position: "Senior UI Designer",
      tag1: "Part Time",
      tag2: "Remote",
      price: "$1220/hr",
      city: "Mumbai, India",
    },
    {
      logo: "https://imgs.search.brave.com/bnCzD-oldHI4wROujZpelXwfvf_lZixfQk32AZJkKyk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2RiLzI1/LzM3L2RiMjUzN2Ex/YmM1ZjZjNmYxYjIx/MjY3ODUzYjZlN2Ix/LmpwZw",
      companyName: "Microsoft",
      jobPostedDate: "2 days ago",
      position: "Frontend Developer",
      tag1: "Full Time",
      tag2: "On Site",
      price: "$1500/hr",
      city: "Bangalore, India",
    },
    {
      logo: "https://imgs.search.brave.com/IEVm-jXm8fqTB8_sBrFF5mP5h1DkJEZCdii2h-CVSw4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/bWFrZXJyLmFpL2Js/b2cvd3AtY29udGVu/dC91cGxvYWRzLzIw/MjQvMDEvZ29vZ2xl/LWxvZ28tMTAyNHg2/MTUucG5n",
      companyName: "Google",
      jobPostedDate: "1 day ago",
      position: "React Developer",
      tag1: "Full Time",
      tag2: "Remote",
      price: "$1800/hr",
      city: "Hyderabad, India",
    },
    {
      logo: "https://imgs.search.brave.com/l8YOBWTgROGm4YBhOaPYcUcTSphfG4ZVEdoYpR30yy8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzQxL2Yw/LzZlLzQxZjA2ZWY3/M2M1MGI5NzcxMzYw/ZGMxYTg1ODc1MGZk/LmpwZw",
      companyName: "Netflix",
      jobPostedDate: "3 days ago",
      position: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Hybrid",
      price: "$1300/hr",
      city: "Delhi, India",
    },
    {
      logo: "https://imgs.search.brave.com/JjnCvm2o-dymVlO2CmJDWF4g9lSLisfJfNuH3e71lbs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzMxLzMy/L2ZkLzMxMzJmZDQx/NjE0YTAwNzdkOTcz/NDdmZGMxNzQxYWRk/LmpwZw",
      companyName: "Meta",
      jobPostedDate: "6 days ago",
      position: "MERN Stack Developer",
      tag1: "Full Time",
      tag2: "Remote",
      price: "$1600/hr",
      city: "Pune, India",
    },
    {
      logo: "https://imgs.search.brave.com/gLpAafD_vPwsOGzAwRfXvxPY0xQ4_IBsUzuoMzZ2SyI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMudHVyYm9sb2dv/LmNvbS9ibG9nL2Vu/LzIwMjEvMDcvMjAw/NDU2NDEvU3BvdGlm/eV9sb2dvX3N5bWJv/bC5wbmc",
      companyName: "Spotify",
      jobPostedDate: "4 days ago",
      position: "Product Designer",
      tag1: "Contract",
      tag2: "Hybrid",
      price: "$1100/hr",
      city: "Chandigarh, India",
    },
    {
      logo: "https://imgs.search.brave.com/URz91RHf4ijuqvQpkpUasJedbXiHafrvQv8d2J0E9go/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ibG9n/LmxvZ29tYXN0ZXIu/YWkvYXNzZXRzL3Np/dGUvNmUvNmUyM2U1/Y2JhZTQ5MzEyNWY2/NzcwNjIwYzBjZTMx/ZTE1NTlhMWJiZDE4/OWFhYWQ0ZjkxMGU1/ZThmMzZhNzg1MS5q/cGc",
      companyName: "Adobe",
      jobPostedDate: "7 days ago",
      position: "Backend Developer",
      tag1: "Full Time",
      tag2: "Remote",
      price: "$1400/hr",
      city: "Chennai, India",
    },
    {
      logo: "https://imgs.search.brave.com/0DUIqbvXuKVlvY4vsvc-70Na0UQyafFCIr-XSuzEQhU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/d29ybGR2ZWN0b3Js/b2dvLmNvbS9sb2dv/cy91YmVyLTExLnN2/Zw",
      companyName: "Uber",
      jobPostedDate: "2 days ago",
      position: "Software Engineer",
      tag1: "Full Time",
      tag2: "Hybrid",
      price: "$1700/hr",
      city: "Gurgaon, India",
    },
  ];
  return (
    <div className="flex flex-wrap">
      {jobs.map((elem) => {
        return (
          <Card
            companyName={elem.companyName}
            img={elem.logo}
            jobPostedDate={elem.jobPostedDate}
            position={elem.position}
            tag1={elem.tag1}
            tag2={elem.tag2}
            price={elem.price}
            city={elem.city}
          />
        );
      })}
    </div>
  );
};

export default App;
