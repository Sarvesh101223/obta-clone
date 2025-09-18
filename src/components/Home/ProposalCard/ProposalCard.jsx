import "./ProposalCard.css";

const ProposalCard = () => {
    return (
        <div className="proposal-card">
            <div className="proposal-wrapper">
                <div className="proposal-content">
                    <h2>Driving cash flow success through smarter collections</h2>
                    <p>Connect with a payments expert today. Ready to explore? Start with our Discover plan</p>
                </div>

                <div className="proposal-btns">
                    <button className="btn hover-btn"><span>Book a Demo</span></button>
                    <button className="btn hover-btn"><span>Talk to Our Team</span></button>
                </div>
            </div>
        </div>
    )
}

export default ProposalCard
