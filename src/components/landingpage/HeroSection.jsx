import './HeroSection.css';

function HeroSection({ data = {}, onUpdate }) {
    const defaultData = {
        headline: 'Build Amazing Landing Pages',
        subheadline: 'Create stunning, high-converting landing pages with our drag-and-drop builder',
        ctaText: 'Get Started',
        ctaLink: '#',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        ...data
    };

    return (
        <section className="hero-section" style={{ background: defaultData.background }}>
            <div className="hero-content">
                <h1 className="hero-headline">{defaultData.headline}</h1>
                <p className="hero-subheadline">{defaultData.subheadline}</p>
                <a href={defaultData.ctaLink} className="hero-cta">
                    {defaultData.ctaText}
                </a>
            </div>
        </section>
    );
}

export default HeroSection;
