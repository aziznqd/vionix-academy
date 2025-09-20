
import Aboutus from "@/components/pages/home/Aboutus";
import Feedback from "@/components/pages/home/Feedback";
import Intro from "@/components/pages/home/Intro";
import Programs from "@/components/pages/home/Programs";
import Questions from "@/components/pages/home/Questions";
import Register from "@/components/pages/home/Register";
import Steps from "@/components/pages/home/Steps";
import Whyvionix from "@/components/pages/home/whyvionix";
import Footer from "@/components/ui/Footer";


export default function Home() {




  return (
    // <main className="font-mont">
    <>
      <Intro />
      <Whyvionix />
      <section className="bggradient">
        <Programs />
        <Steps />
        <Feedback />
        <Register />
      </section>
      <Aboutus />
      <section className="bggradient2">
        <Questions />
        <Footer />
      </section>

    </>
    // </main>
  );
}                                                                                                                                                                                                                                                                                                                           
