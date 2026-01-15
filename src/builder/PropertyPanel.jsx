import { useState, useEffect } from 'react';
import './PropertyPanel.css';

function PropertyPanel({ component, onUpdate }) {
    const [formData, setFormData] = useState({});

    useEffect(() => {
        if (component) {
            setFormData(component.data || {});
        }
    }, [component]);

    if (!component) {
        return (
            <aside className="property-panel">
                <div className="panel-empty">
                    <div className="empty-icon">
                        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                            <rect x="15" y="15" width="30" height="30" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                            <path d="M22 25H38M22 30H38M22 35H32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
                        </svg>
                    </div>
                    <h3>No component selected</h3>
                    <p>Select a component from the canvas to edit its properties</p>
                </div>
            </aside>
        );
    }

    const handleChange = (field, value) => {
        const newData = { ...formData, [field]: value };
        setFormData(newData);
        onUpdate(newData);
    };

    const renderFields = () => {
        switch (component.type) {
            case 'hero':
                return (
                    <>
                        <div className="form-group">
                            <label htmlFor="headline">Headline</label>
                            <input
                                id="headline"
                                type="text"
                                className="input"
                                value={formData.headline || 'Build Amazing Landing Pages'}
                                onChange={(e) => handleChange('headline', e.target.value)}
                                placeholder="Enter headline"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="subheadline">Subheadline</label>
                            <textarea
                                id="subheadline"
                                className="input"
                                rows="3"
                                value={formData.subheadline || 'Create stunning, high-converting landing pages with our drag-and-drop builder'}
                                onChange={(e) => handleChange('subheadline', e.target.value)}
                                placeholder="Enter subheadline"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="ctaText">Button Text</label>
                            <input
                                id="ctaText"
                                type="text"
                                className="input"
                                value={formData.ctaText || 'Get Started'}
                                onChange={(e) => handleChange('ctaText', e.target.value)}
                                placeholder="Enter button text"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="ctaLink">Button Link</label>
                            <input
                                id="ctaLink"
                                type="text"
                                className="input"
                                value={formData.ctaLink || '#'}
                                onChange={(e) => handleChange('ctaLink', e.target.value)}
                                placeholder="Enter button link"
                            />
                        </div>
                    </>
                );

            case 'features':
                return (
                    <>
                        <div className="form-group">
                            <label htmlFor="title">Section Title</label>
                            <input
                                id="title"
                                type="text"
                                className="input"
                                value={formData.title || 'Amazing Features'}
                                onChange={(e) => handleChange('title', e.target.value)}
                                placeholder="Enter section title"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="subtitle">Section Subtitle</label>
                            <textarea
                                id="subtitle"
                                className="input"
                                rows="2"
                                value={formData.subtitle || 'Everything you need to build stunning landing pages'}
                                onChange={(e) => handleChange('subtitle', e.target.value)}
                                placeholder="Enter section subtitle"
                            />
                        </div>
                        <p className="form-hint">💡 Feature items can be customized in a future update</p>
                    </>
                );

            case 'cta':
                return (
                    <>
                        <div className="form-group">
                            <label htmlFor="title">Title</label>
                            <input
                                id="title"
                                type="text"
                                className="input"
                                value={formData.title || 'Ready to Get Started?'}
                                onChange={(e) => handleChange('title', e.target.value)}
                                placeholder="Enter title"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                className="input"
                                rows="2"
                                value={formData.description || 'Join thousands of users building amazing landing pages'}
                                onChange={(e) => handleChange('description', e.target.value)}
                                placeholder="Enter description"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="buttonText">Button Text</label>
                            <input
                                id="buttonText"
                                type="text"
                                className="input"
                                value={formData.buttonText || 'Start Building Now'}
                                onChange={(e) => handleChange('buttonText', e.target.value)}
                                placeholder="Enter button text"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="buttonLink">Button Link</label>
                            <input
                                id="buttonLink"
                                type="text"
                                className="input"
                                value={formData.buttonLink || '#'}
                                onChange={(e) => handleChange('buttonLink', e.target.value)}
                                placeholder="Enter button link"
                            />
                        </div>
                    </>
                );

            case 'footer':
                return (
                    <>
                        <div className="form-group">
                            <label htmlFor="companyName">Company Name</label>
                            <input
                                id="companyName"
                                type="text"
                                className="input"
                                value={formData.companyName || 'Landing Page Builder'}
                                onChange={(e) => handleChange('companyName', e.target.value)}
                                placeholder="Enter company name"
                            />
                        </div>
                        <p className="form-hint">💡 Links and social media can be customized in a future update</p>
                    </>
                );

            default:
                return <p className="form-hint">No properties available for this component</p>;
        }
    };

    return (
        <aside className="property-panel">
            <div className="panel-header">
                <h2 className="panel-title">Properties</h2>
                <span className="component-badge">{component.type}</span>
            </div>

            <div className="panel-content">
                {renderFields()}
            </div>
        </aside>
    );
}

export default PropertyPanel;
