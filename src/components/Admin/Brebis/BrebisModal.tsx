import React, { useState, useEffect } from 'react';
import { Brebis } from '../../../types';
import './BrebisModal.css';

interface BrebisModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (formData: FormData) => Promise<void>;
    brebis?: Brebis | null; // null for create, Brebis object for edit
    title: string;
}

const BrebisModal: React.FC<BrebisModalProps> = ({ 
    isOpen, 
    onClose, 
    onSave, 
    brebis, 
    title 
}) => {
    const [formData, setFormData] = useState({
        nom: '',
        description: '',
        prix: '',
        age: '',
        race: '',
        disponible: true
    });
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (brebis) {
            // Edit mode - populate form with existing data
            setFormData({
                nom: brebis.nom || '',
                description: brebis.description || '',
                prix: brebis.prix.toString() || '',
                age: brebis.age?.toString() || '',
                race: brebis.race || '',
                disponible: brebis.disponible
            });
            
            // Set existing image preview
            if (brebis.image) {
                setImagePreview(`${process.env.REACT_APP_API_URL?.replace('/api', '')}/uploads/${brebis.image}`);
            }
        } else {
            // Create mode - reset form
            setFormData({
                nom: '',
                description: '',
                prix: '',
                age: '',
                race: '',
                disponible: true
            });
            setImagePreview(null);
        }
        setImageFile(null);
        setError('');
    }, [brebis, isOpen]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                setError('Veuillez sélectionner un fichier image valide');
                return;
            }
            
            // Validate file size (5MB)
            if (file.size > 5 * 1024 * 1024) {
                setError('Le fichier est trop volumineux. Taille maximale: 5MB');
                return;
            }

            setImageFile(file);
            setError('');
            
            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setImagePreview(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Validation
            if (!formData.nom.trim()) {
                throw new Error('Le nom est requis');
            }
            if (!formData.description.trim()) {
                throw new Error('La description est requise');
            }
            if (!formData.prix || parseFloat(formData.prix) <= 0) {
                throw new Error('Le prix doit être un nombre positif');
            }

            // Create FormData
            const submitFormData = new FormData();
            submitFormData.append('nom', formData.nom.trim());
            submitFormData.append('description', formData.description.trim());
            submitFormData.append('prix', formData.prix);
            submitFormData.append('disponible', formData.disponible.toString());
            
            if (formData.age) {
                submitFormData.append('age', formData.age);
            }
            if (formData.race.trim()) {
                submitFormData.append('race', formData.race.trim());
            }
            if (imageFile) {
                submitFormData.append('image', imageFile);
            }

            await onSave(submitFormData);
            onClose();
        } catch (err: any) {
            setError(err.message || 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{title}</h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} className="brebis-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="nom">Nom de la brebis *</label>
                            <input
                                type="text"
                                id="nom"
                                name="nom"
                                value={formData.nom}
                                onChange={handleInputChange}
                                required
                                placeholder="Ex: Bella"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="prix">Prix (€) *</label>
                            <input
                                type="number"
                                id="prix"
                                name="prix"
                                value={formData.prix}
                                onChange={handleInputChange}
                                required
                                min="0"
                                step="0.01"
                                placeholder="Ex: 500"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description *</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            required
                            rows={4}
                            placeholder="Décrivez la brebis..."
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="age">Âge (années)</label>
                            <input
                                type="number"
                                id="age"
                                name="age"
                                value={formData.age}
                                onChange={handleInputChange}
                                min="0"
                                placeholder="Ex: 2"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="race">Race</label>
                            <input
                                type="text"
                                id="race"
                                name="race"
                                value={formData.race}
                                onChange={handleInputChange}
                                placeholder="Ex: Mérinos"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="image">Image</label>
                        <input
                            type="file"
                            id="image"
                            name="image"
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                        <small>Formats acceptés: PNG, JPG, JPEG, GIF. Taille max: 5MB</small>
                    </div>

                    {imagePreview && (
                        <div className="image-preview">
                            <img src={imagePreview} alt="Aperçu" />
                        </div>
                    )}

                    <div className="form-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                name="disponible"
                                checked={formData.disponible}
                                onChange={handleInputChange}
                            />
                            Disponible à l'investissement
                        </label>
                    </div>

                    <div className="modal-footer">
                        <button type="button" onClick={onClose} className="btn btn-secondary">
                            Annuler
                        </button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Enregistrement...' : (brebis ? 'Modifier' : 'Créer')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BrebisModal;