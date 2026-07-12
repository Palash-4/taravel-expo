import Hero from "@/components/Hero";
import PopularDestinations from "@/home/PopularDestinations";
import Categories from "@/home/Categories";
import Statistics from "@/home/Statistics";
import Testimonials from "@/home/Testimonials";
import WhyChooseUs from "@/home/WhyChooseUs";
import Blogs from "@/home/Blogs";
import Newsletter from "@/home/NewsLetter";
import FAQ from "@/home/FAQ";


export default function Home() {
  return (
    <div >
    <Hero></Hero>
    <PopularDestinations></PopularDestinations>
    <Categories></Categories>
    <Statistics></Statistics>
    <Testimonials></Testimonials>
    <WhyChooseUs></WhyChooseUs>
    <Blogs></Blogs>
    <Newsletter></Newsletter>
    <FAQ></FAQ>
   
    </div>
  );
}
