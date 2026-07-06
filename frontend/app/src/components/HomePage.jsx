import FeatureHighlights from './HomeComponents/FeatureHighlights'
import ImageHero from './HomeComponents/ImageHero'
import Hero from './HomeComponents/Hero'
import StudyHero from './HomeComponents/StudyHero'



const HomePage = () => {
     
    return (
        <div>
            <ImageHero />

                {/* Overlay */}
                <div className="bg-gradient-to-b from-gray-300 to-transparent dark:from-blue-900/30 w-full h-full absolute top-0 left-0 z-0 pointer-events-none"></div>

                <Hero />
                <FeatureHighlights />
                <StudyHero />
            </div>



        )
}




export default HomePage;