import React from "react";
import Section1 from "./components/section1/section1";
import Section2 from "./components/section2/section2";
const App = () => {
  const users = [
    {
      // Placeholder image URL
      img: "https://images.unsplash.com/photo-1661955657913-510565d33ba2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      intro:
        "Adipisicing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      tag: "Excited",
      colour:"blue",
    },
    {
      // Placeholder image URL
      img: "https://plus.unsplash.com/premium_photo-1731355868248-334b5698fe48?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      intro:
        "Qui nesciunt consectetur eos. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.",
      tag: "Content",
      
      colour:"green",
    },
    {
      // Placeholder image URL
      img: "https://images.unsplash.com/photo-1752778935805-e50347ada681?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      intro:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Minimal content.",
      tag: "Ready",
      
      colour:"pink",
    },
    {
      // Placeholder image URL
      img: "https://images.unsplash.com/photo-1746652433560-fb39d6136620?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      intro:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      tag: "Optimistic",
      
      colour:"grey",
    },
  ];
  return (
    <div>
      <Section1 data={users}/>
      
    </div>
  );
};

export default App;
