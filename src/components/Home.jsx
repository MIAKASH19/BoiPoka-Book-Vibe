import HeroSection from "./HeroSection";
import Books from "./Books";
import { useLoaderData } from "react-router";

const Home = () => {
    const data = useLoaderData()
    
  return (
    <div className="">
      <HeroSection />
      <Books data={data}/>
    </div>
  );
};

export default Home;
