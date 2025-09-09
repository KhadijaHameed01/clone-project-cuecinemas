import { comingSoonMoviesData, newSellingMoviesData, qrCodeImages } from "../assets/constant"
import { gallerySlides } from "../assets/constant"
import HeroComponent from "../components/HeroComponent"
import MovieSlider from "../components/MovieSlider"
import ImageSlider from "../components/ImageSlider"
import Form from "../components/Form"
import Card from "../components/card"



const Home = () => {
  return (
    <section className="w-[1025px] mx-auto px-2 sm:px-6 lg:px-3 overflow-x-hidden pb-12">
  <HeroComponent />

  <section className="flex gap-3 mt-6">
    <main className="flex-1">
      <h1 className="text-[#fdc729] font-gotham text-[30px] font-bold">
        Now Selling
      </h1>
      <MovieSlider movies={newSellingMoviesData} />
      <ImageSlider slideImages={gallerySlides} width={'w-[691.2px]'} height={'360px'}/>
      <h1 className="text-[#fdc729] font-gotham text-[30px] font-bold">
        Coming Soon
      </h1>
      <MovieSlider movies={comingSoonMoviesData} />
    </main>

    <aside className="hidden lg:flex w-[300px] flex-col mt-14">
      <Form /> 
      <Card/>
       <ImageSlider slideImages={qrCodeImages} />
    </aside>
  </section>
</section>

  )
}

export default Home