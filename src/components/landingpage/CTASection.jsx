import './CTASection.css';

function CTASection({ data = {} }) {
    const defaultData = {
        title: 'Ready to Get Started?',
        description: 'Join thousands of users building amazing landing pages',
        buttonText: 'Start Building Now',
        buttonLink: '#',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        ...data
    };

    return (
        <section className="cta-section" style={{ background: defaultData.background }}>
            <div className="container">
                <div className="cta-content">
                    <h2 className="cta-title">{defaultData.title}</h2>
                    <p className="cta-description">{defaultData.description}</p>
                    <a href={defaultData.buttonLink} className="cta-button">
                        {defaultData.buttonText}
                    </a>
                </div>
            </div>
        </section>
    );
}

export default CTASection;
