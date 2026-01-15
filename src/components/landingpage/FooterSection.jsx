import './FooterSection.css';

function FooterSection({ data = {} }) {
    const defaultData = {
        companyName: 'Landing Page Builder',
        links: [
            { text: 'About', url: '#' },
            { text: 'Features', url: '#' },
            { text: 'Pricing', url: '#' },
            { text: 'Contact', url: '#' }
        ],
        social: [
            { name: 'Twitter', url: '#', icon: '𝕏' },
            { name: 'Facebook', url: '#', icon: 'f' },
            { name: 'LinkedIn', url: '#', icon: 'in' }
        ],
        ...data
    };

    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3 className="footer-logo">{defaultData.companyName}</h3>
                        <p className="footer-tagline">Build amazing landing pages</p>
                    </div>
                    <div className="footer-links">
                        {defaultData.links.map((link, index) => (
                            <a key={index} href={link.url} className="footer-link">
                                {link.text}
                            </a>
                        ))}
                    </div>
                    <div className="footer-social">
                        {defaultData.social.map((social, index) => (
                            <a key={index} href={social.url} className="social-link" title={social.name}>
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} {defaultData.companyName}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default FooterSection;
