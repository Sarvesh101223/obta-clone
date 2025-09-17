import './WhatWeDo.css';

const WhatWeDo = () => {
    const helpServices = [
        {
            id: 1,
            icon: "assets/images/home/what-we-do/icon1.svg",
            title: "AI-Powered Credit Behavior Analysis",
            description: "Understand how your customers pay, with behavior-based insights that evolve with every transaction"
        },
        {
            id: 2,
            icon: "assets/images/home/what-we-do/icon2.svg", 
            title: "Automated Invoice Management ",
            description: "Streamline invoice allocation and reconciliation for real-time visibility and reduced manual effort."
        },
        {
            id: 3,
            icon: "assets/images/home/what-we-do/icon3.svg",
            title: "Dynamic Credit Scoring", 
            description: "Make faster, smarter credit decisions with AI-driven scoring models that adapt to payment patterns."
        },
        {
            id: 4,
            icon: "assets/images/home/what-we-do/icon4.svg",
            title: "DSO Optimization",
            description: "Actively reduce Days Sales Outstanding with predictive collections and intelligent prioritization"
        },
        {
            id: 5,
            icon: "assets/images/home/what-we-do/icon5.svg",
            title: "Smart Collections Automation",
            description: "Trigger timely, tailored follow-ups to accelerate recovery and improve customer experience."
        },
        {
            id: 6,
            icon: "assets/images/home/what-we-do/icon6.svg",
            title: "Smart Collections Automation",
            description: "Stay fully prepared for audits and reviews with transparent, well-structured data and traceable histories."
        },
        {
            id: 7,
            icon: "assets/images/home/what-we-do/icon7.svg",
            title: "Due Diligence Dashboards",
            description: "Access real-time intelligence on account health, risk exposure, and customer trends all in one view."
        },

    ];

    return (
        <div className='what-we-do container'>
            <div className="what-we-do-wrapper">
                <div className="what-we-do-left">
                    <h2>What We Do</h2>

                    <p>
                        At OBTA, we help businesses unlock the full potential of their receivables with AI-powered precision.
                        Our intelligent platform simplifies credit and collections - enabling finance teams to accelerate cash flow,
                        improve working capital, and support faster decision-making with confidence.
                    </p>

                    <p>
                        Built for seamless integration, OBTA enhances your team's ability to act on real-time insights,
                        stay fully audit-ready, and operate with complete due diligence transparency across every transaction.
                    </p>

                    <button className="btn hover-btn"><span>Contact Us</span></button>
                </div>

                <div className="what-we-do-right">
                    <h3>How We Help</h3>
                    <div className="help-services">
                        {helpServices.map((service) => (
                            <div key={service.id} className="help-service">
                                <div className="img-wrapper">
                                    <img src={service.icon} alt={service.title} />
                                </div>
                                <p>
                                    <span>{service.title}</span> - {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WhatWeDo;
