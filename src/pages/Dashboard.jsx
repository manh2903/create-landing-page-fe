import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectAPI } from '../services/api';
import './Dashboard.css';

function Dashboard() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            setLoading(true);
            const data = await projectAPI.getAll();
            setProjects(data);
            setError(null);
        } catch (err) {
            setError('Failed to load projects');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateProject = async () => {
        try {
            const newProject = await projectAPI.create({
                name: `Project ${projects.length + 1}`,
                components: []
            });
            navigate(`/builder/${newProject.id}`);
        } catch (err) {
            alert('Failed to create project');
            console.error(err);
        }
    };

    const handleDeleteProject = async (id, e) => {
        e.stopPropagation();
        if (!confirm('Are you sure you want to delete this project?')) return;

        try {
            await projectAPI.delete(id);
            setProjects(projects.filter(p => p.id !== id));
        } catch (err) {
            alert('Failed to delete project');
            console.error(err);
        }
    };

    const handleOpenProject = (id) => {
        navigate(`/builder/${id}`);
    };

    if (loading) {
        return (
            <div className="dashboard">
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Loading projects...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <div className="container">
                    <div className="header-content">
                        <div>
                            <h1 className="dashboard-title">Landing Page Builder</h1>
                            <p className="dashboard-subtitle">Create stunning landing pages with drag & drop</p>
                        </div>
                        <button className="btn btn-primary btn-lg" onClick={handleCreateProject}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                            New Project
                        </button>
                    </div>
                </div>
            </header>

            <main className="dashboard-main">
                <div className="container">
                    {error && (
                        <div className="error-message">
                            <p>{error}</p>
                            <button className="btn btn-secondary" onClick={loadProjects}>Retry</button>
                        </div>
                    )}

                    {projects.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-state-icon">
                                <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                                    <rect x="20" y="30" width="80" height="60" rx="8" stroke="currentColor" strokeWidth="3" opacity="0.3" />
                                    <rect x="30" y="45" width="30" height="4" rx="2" fill="currentColor" opacity="0.3" />
                                    <rect x="30" y="55" width="60" height="4" rx="2" fill="currentColor" opacity="0.3" />
                                    <rect x="30" y="65" width="50" height="4" rx="2" fill="currentColor" opacity="0.3" />
                                </svg>
                            </div>
                            <h2>No projects yet</h2>
                            <p>Create your first landing page project to get started</p>
                            <button className="btn btn-primary btn-lg" onClick={handleCreateProject}>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                                Create First Project
                            </button>
                        </div>
                    ) : (
                        <div className="projects-grid">
                            {projects.map(project => (
                                <div
                                    key={project.id}
                                    className="project-card"
                                    onClick={() => handleOpenProject(project.id)}
                                >
                                    <div className="project-preview">
                                        <div className="preview-placeholder">
                                            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                                                <rect x="10" y="15" width="40" height="30" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.5" />
                                                <rect x="15" y="22" width="15" height="2" rx="1" fill="currentColor" opacity="0.5" />
                                                <rect x="15" y="28" width="30" height="2" rx="1" fill="currentColor" opacity="0.5" />
                                                <rect x="15" y="34" width="25" height="2" rx="1" fill="currentColor" opacity="0.5" />
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="project-info">
                                        <h3 className="project-name">{project.name}</h3>
                                        <p className="project-meta">
                                            {project.components?.length || 0} components •
                                            Updated {new Date(project.updatedAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="project-actions">
                                        <button
                                            className="btn btn-ghost btn-sm"
                                            onClick={(e) => handleDeleteProject(project.id, e)}
                                            title="Delete project"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M2 4H14M6 4V2H10V4M6 7V12M10 7V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                                <path d="M3 4L4 14H12L13 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
