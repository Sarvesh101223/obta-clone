import ProposalCard from '@/components/Home/ProposalCard/ProposalCard';
import './CreditOps.css';

const CreditOps = () => {
  return (
    <section className='creditops'>
        <div className="creditops-wrapper container">
            <h2 className='title'>Let's Build Your Credit Ops for Scale</h2>

            <div className="creditops-card">
                <div className="creditops-card-left">
                    <h3>Ready to get paid faster and smarter?</h3>
                    <p>Let OBTA help you streamline your receivables and unlock working capital.</p>
                    <div className="img-wrapper">
                        <img src="/assets/images/home/banner.jpg" alt="" />
                    </div>
                </div>

                <div className="creditops-card-right">
                    <h3>Ready to Transform Your Credit Operations?</h3>
                    <div className="credit-operations">
                        <div className="credit-operation">
                            <div className="icon-wrapper">
                                <img src="/assets/images/home/operations/icon1.svg" alt="operation icon" />
                            </div>
                            <p>Smart Automation</p>
                        </div>
                        <div className="credit-operation">
                            <div className="icon-wrapper">
                                <img src="/assets/images/home/operations/icon2.svg" alt="operation icon" />
                            </div>
                            <p>Faster Collections</p>
                        </div>
                        <div className="credit-operation">
                            <div className="icon-wrapper">
                                <img src="/assets/images/home/operations/icon3.svg" alt="operation icon" />
                            </div>
                            <p>Better Cash Flow</p>
                        </div>
                    </div>
                    <div className="img-wrapper">
                        <img src="/assets/images/home/ready-to-transform.png" alt="" />
                    </div>
                </div>
            </div>

            <ProposalCard />
        </div>
    </section>
  )
}

export default CreditOps;
