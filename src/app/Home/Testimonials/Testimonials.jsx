"use client";
import './Testimonials.css';
import { useState, useEffect } from 'react';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const testimonials = [
        {
            id: 1,
            quote: "We were hesitant at first, but OBTA helped us collect faster without damaging client relationships. The personalized communication templates and analytics helped us maintain a professional approach while improving recovery rates",
            name: "John Smith",
            company: "CFO, GlobalTrade Inc",
            image: "https://randomuser.me/api/portraits/men/32.jpg"
        },
        {
            id: 2,
            quote: "OBTA transformed our credit management process completely. The AI-powered automation reduced our manual work by 70% and improved our cash flow significantly.",
            name: "Sarah Johnson",
            company: "Finance Director, TechCorp Solutions",
            image: "https://randomuser.me/api/portraits/women/44.jpg"
        },
        {
            id: 3,
            quote: "The real-time insights and predictive analytics have been game-changers for our business. We can now identify potential risks early and take proactive measures.",
            name: "Michael Chen",
            company: "CEO, Innovation Dynamics",
            image: "https://randomuser.me/api/portraits/men/56.jpg"
        }
    ];

    const nextSlide = () => {
        if (!isTransitioning) {
            setIsTransitioning(true);
            setTimeout(() => {
                setCurrentIndex((prevIndex) => 
                    prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
                );
                setIsTransitioning(false);
            }, 300);
        }
    };

    const prevSlide = () => {
        if (!isTransitioning) {
            setIsTransitioning(true);
            setTimeout(() => {
                setCurrentIndex((prevIndex) => 
                    prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
                );
                setIsTransitioning(false);
            }, 300);
        }
    };

    useEffect(() => {
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className='testimonials'>
            <div className="testimonials-wrapper container">
                <h2>What Our Clients Say</h2>
                <div className={`testimonial-card ${isTransitioning ? 'fade-out' : 'fade-in'}`}>
                    <p>"{testimonials[currentIndex].quote}"</p>
                    <div className="client-card">
                        <div className="img-wrapper">
                            <img src={testimonials[currentIndex].image} alt="client" />
                        </div>
                        <div className="client-details">
                            <h3>{testimonials[currentIndex].name}</h3>
                            <p className='client-company'>{testimonials[currentIndex].company}</p>
                        </div>
                    </div>
                </div>
                <div className="slider-btns">
                    <button 
                        type="button" 
                        onClick={prevSlide}
                        className="slider-btn prev-btn"
                        aria-label="Previous testimonial"
                    >
                        <img src="/assets/images/home/prev-arrow.svg" alt="" />
                    </button>
                    <button 
                        type="button" 
                        onClick={nextSlide}
                        className="slider-btn next-btn"
                        aria-label="Next testimonial"
                    >
                        <img src="/assets/images/home/next-arrow.svg" alt="" />
                    </button>
                </div>
            </div>  
        </section>
    )
}

export default Testimonials;    
