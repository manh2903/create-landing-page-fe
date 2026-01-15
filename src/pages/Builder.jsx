import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { projectAPI } from '../services/api';
import ComponentPalette from '../builder/ComponentPalette';
import BuilderCanvas from '../builder/BuilderCanvas';
import PropertyPanel from '../builder/PropertyPanel';
import './Builder.css';

function Builder() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [project, setProject] = useState(null);
    const [components, setComponents] = useState([]);
    const [selectedComponent, setSelectedComponent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (id) {
            loadProject();
        } else {
            setLoading(false);
        }
    }, [id]);

    const loadProject = async () => {
        try {
            setLoading(true);
            const data = await projectAPI.getById(id);
            setProject(data);
            setComponents(data.components || []);
        } catch (err) {
            console.error(err);
            alert('Failed to load project');
            navigate('/');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!id) return;

        try {
            setSaving(true);
            await projectAPI.update(id, {
                ...project,
                components
            });
            alert('Project saved successfully!');
        } catch (err) {
            console.error(err);
            alert('Failed to save project');
        } finally {
            setSaving(false);
        }
    };

    const handleExport = async () => {
        if (!id) return;

        try {
            const { html, filename } = await projectAPI.export(id);

            // Create download link
            const blob = new Blob([html], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            a.click();
            URL.revokeObjectURL(url);
        } catch (err) {
            console.error(err);
            alert('Failed to export project');
        }
    };

    const handleAddComponent = (componentType) => {
        const newComponent = {
            id: Date.now().toString(),
            type: componentType,
            data: {}
        };
        setComponents([...components, newComponent]);
    };

    const handleUpdateComponent = (id, newData) => {
        setComponents(components.map(comp =>
            comp.id === id ? { ...comp, data: newData } : comp
        ));
    };

    const handleDeleteComponent = (id) => {
        setComponents(components.filter(comp => comp.id !== id));
        if (selectedComponent?.id === id) {
            setSelectedComponent(null);
        }
    };

    const handleMoveComponent = (dragIndex, hoverIndex) => {
        const newComponents = [...components];
        const [removed] = newComponents.splice(dragIndex, 1);
        newComponents.splice(hoverIndex, 0, removed);
        setComponents(newComponents);
    };

    if (loading) {
        return (
            <div className="builder-loading">
                <div className="spinner"></div>
                <p>Loading project...</p>
            </div>
        );
    }

    return (
        <DndProvider backend={HTML5Backend}>
            <div className="builder">
                <header className="builder-header">
                    <div className="builder-header-left">
                        <button className="btn btn-ghost" onClick={() => navigate('/')}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M15 10H5M5 10L10 5M5 10L10 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                            Back
                        </button>
                        <h1 className="builder-title">{project?.name || 'New Project'}</h1>
                    </div>
                    <div className="builder-header-right">
                        <button className="btn btn-secondary" onClick={handleExport} disabled={!id}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M10 3V12M10 12L7 9M10 12L13 9M4 17H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                            Export
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={handleSave}
                            disabled={saving || !id}
                        >
                            {saving ? 'Saving...' : 'Save'}
                        </button>
                    </div>
                </header>

                <div className="builder-workspace">
                    <ComponentPalette onAddComponent={handleAddComponent} />

                    <BuilderCanvas
                        components={components}
                        selectedComponent={selectedComponent}
                        onSelectComponent={setSelectedComponent}
                        onDeleteComponent={handleDeleteComponent}
                        onMoveComponent={handleMoveComponent}
                        onUpdateComponent={handleUpdateComponent}
                    />

                    <PropertyPanel
                        component={selectedComponent}
                        onUpdate={(newData) => {
                            if (selectedComponent) {
                                handleUpdateComponent(selectedComponent.id, newData);
                            }
                        }}
                    />
                </div>
            </div>
        </DndProvider>
    );
}

export default Builder;
