import './WhyOBTA.css';

const WhyOBTA = () => {
    const cardsData = [
        {
            id: 1,
            title: "Built by finance professionals",
            bg: "#DFB68E",
            description: "Our platform is designed by experts who've been in your shoes: CFOs, credit controllers, and risk leaders who understand the pain points of managing receivables, collections, and risk.",
            image: "/assets/images/home/pattern/pattern1.svg"
        },
        {
            id: 2,
            title: "AI-Powered & Automation-First",
            bg: "#6E6E6E",
            description: "Say goodbye to manual follow-ups and guesswork. OBTA uses automation and intelligent algorithms to manage everything from invoice allocation to customer risk scoring so your team can focus on driving a progressive, data-led business strategy.",
            image: "/assets/images/home/pattern/pattern2.svg"
        },
        {
            id: 3,
            title: "Seamless Onboarding & Integration",
            bg: "#363535",
            description: "OBTA connects effortlessly with your existing systems  including Tally, Zoho, Salesforce, QuickBooks, and more. Our onboarding experts ensure a fast, secure, and smooth transition with zero data loss, end to-end encryption, and complete data privacy at every stage so you can start realizing value from day one, with total peace of mind.",
            image: "/assets/images/home/pattern/pattern3.svg"
        },
        {
            id: 4,
            title: "Seamless integration",
            bg: "",
            description: "At OBTA, pricing is designed around real productivity gains  based on saved man hours, streamlined completions, and measurable outcomes. For partners and resellers, our retailer ship model offers flexible tiers, attractive margins, and the freedom to grow your regional presence with OBTA’s trusted credit management platform.",
            image: "/assets/images/home/pattern/pattern4.svg"
        },
        {
            id: 5,
            title: "Transparent Pricing & Flexible Plans",
            bg: "#6E6E6E",
            description: "Join the growing number of businesses in:",
            image: "/assets/images/home/pattern/pattern5.svg"
        },
    ]

    return (
        <section className='why-obta'>
            <div className="why-obta-wrapper container">
                <div className="why-obta-intro">
                    <div className="intro-left">
                        <h2>Why Choose OBTA?</h2>
                        <p>
                            OBTA is the essential AI-powered platform that empowers finance teams to manage credit with confidence, achieve faster receivables, and unlock smarter, faster cash flow.
                        </p>
                    </div>

                    <div className="intro-right">
                        <div className="img-wrapper">
                            <img src="/assets/images/home/why-obta.jpg" alt="Why obta" />
                        </div>
                    </div>
                </div>

                <div className="cards-wrapper">
                    {cardsData.map((card, index) => (
                        <div key={card.id} className="card">
                            <div className="card-top" style={{background: card.bg}}>
                                <img src={card.image} alt={card.title} />
                                <h2>{card.title}</h2>
                            </div>

                            <p>{card.description}</p>

                            {index === cardsData.length - 1 && (
                                <div className="source-btns">
                                    <button className="btn"><span>Manufacturing</span></button>
                                    <button className="btn"><span>Wholesale & Trading</span></button>
                                    <button className="btn"><span>SaaS Subscription</span></button>
                                    <button className="btn"><span>Professional Services</span></button>
                                </div>
                            )}
                        </div>
                    ))}

                </div>
            </div>
        </section>
    )
}

export default WhyOBTA
