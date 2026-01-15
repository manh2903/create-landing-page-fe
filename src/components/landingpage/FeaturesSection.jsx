import './FeaturesSection.css';

function FeaturesSection({ data = {} }) {
    const defaultData = {
        title: 'Amazing Features',
        subtitle: 'Everything you need to build stunning landing pages',
        features: [
            {
                icon: '🎨',
                title: 'Drag & Drop',
                description: 'Easily build pages with our intuitive drag and drop interface'
            },
            {
                icon: '⚡',
                title: 'Lightning Fast',
                description: 'Optimized for performance and speed'
            },
            {
                icon: '📱',
                title: 'Responsive',
                description: 'Looks great on all devices and screen sizes'
            },
            {
                icon: '🎯',
                title: 'Customizable',
                description: 'Full control over colors, fonts, and layouts'
            }
        ],
        ...data
    };

    return (
        <section className="features-section">
            <div className="container">
                <div className="features-header">
                    <h2 className="features-title">{defaultData.title}</h2>
                    <p className="features-subtitle">{defaultData.subtitle}</p>
                </div>
                <div className="features-grid">
                    {defaultData.features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturesSection;
