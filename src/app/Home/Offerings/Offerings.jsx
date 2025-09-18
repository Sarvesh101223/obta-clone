import './Offerings.css';

const Offerings = () => {
    const offeringsData = [
        {
            id: 1, 
            title: "Invoice management",
            description: "Automated allocation, reconciliation, multi-currency support, audit-ready logs.",
            features: [
                "Bulk invoice uploads via Excel, API, or direct ERP integration",
                "AI-based auto-allocation of payments to invoices",
                "Real-time reconciliation with instant status updates",
                "Multi-currency support for cross-border transactions"
            ],
            image: "assets/images/home/invoice.jpg",
            readMoreLink: "#"
        },
        {
            id: 2, 
            title: "Collections & follow-ups",
            description: "AI-powered reminders, escalation workflows, multi-channel engagement.",
            features: [
                "Automated reminders via Email, SMS, and WhatsApp",
                "Custom escalation workflows for aging or high-value accounts", 
                "Follow-up tracking dashboard for finance and collections teams",
                "Multi-channel communication to boost response and resolution rates"
            ],
            image: "assets/images/home/collection.jpg",
            readMoreLink: "#"
        },
        {
            id: 3, 
            title: "Credit scoring & risk analysis",
            description: "AI-driven customer risk scores, early-warning alerts, dynamic scoring models.",
            features: [
                "AI-powered customer risk scores to support intelligent credit approvals",
                "Custom credit limit recommendations based on historical payment behavior",
                "Alerts and notifications for accounts showing elevated risk signals", 
                "Behavioral tracking to identify early warning signs and trends"
            ],
            image: "assets/images/home/credit.jpg",
            readMoreLink: "#"
        },
        {
            id: 4, 
            title: "Customer insights dashboard",
            description: "360° receivables view with aging reports, DSO trends, recovery analytics.",
            features: [
                "Aging reports and DSO treands to help prioritize collections strategy",
                "Payment behavior insights to inform credit scoring and follow-up timing",
                "Recovery rate analysis to measure collections effectiveness",
                "Customizable dashboards tailored for CFOs, AR teams, and credit managers"
            ],
            image: "assets/images/home/credit.jpg",
            readMoreLink: "#"
        },
    ];

    return (
        <section className='offerings'>
            <div className="offerings-wrapper container">
                <div className="heading">
                    <h2 className='title'>Core Offerings</h2>
                    <p className='description'>At OBTA, we provide end-to-end credit management solutions to help businesses streamline receivables, reduce risk, and enhance collections efficiency.</p>
                </div>
            </div>

            {offeringsData.map((offering) => (
                <div key={offering.id} className="offering-container">
                    <div className="offering-content">
                        <div className='offering-wrapper'>
                            <div className="offerings-left">
                                <h2>{offering.title}</h2>
                                <p>{offering.description}</p>

                                <ul>
                                    {offering.features.map((feature, index) => (
                                        <li key={index}>{feature}</li>
                                    ))}
                                </ul>

                                <a href={offering.readMoreLink} className="read-more">
                                    <span>Read More</span>
                                    <img src="assets/images/arrow.svg" alt="arrow" />
                                </a>
                            </div>

                            <div className="offerings-right">
                                <div className="img-wrapper">
                                    <img src={offering.image} alt={offering.title} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </section>
    )
}

export default Offerings
