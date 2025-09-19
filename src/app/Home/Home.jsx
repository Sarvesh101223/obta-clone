import HomeBanner from "./HomeBanner/HomeBanner"
import WhatWeDo from "./WhatWeDo/WhatWeDo"
import Offerings from "./Offerings/Offerings"
import Operations from "./Operations/Operations"
import WhyOBTA from "./WhyOBTA/WhyOBTA"
import Testimonials from "./Testimonials/Testimonials"
import CreditOps from "./CreditOps/CreditOps"
import Blog from "./Blog/Blog"

const Home = () => {
  return (
    <div>
      <HomeBanner />
      <WhatWeDo />
      <Offerings />
      <Operations />
      <WhyOBTA />
      <Testimonials />
      <CreditOps />
      <Blog />
    </div>
  )
}

export default Home
