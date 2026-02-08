'use client';

import { Input } from "@/components/ui/input"
import { ImageIcon } from 'lucide-react';

import { useState, useEffect, useRef } from 'react';
import { useApp } from '@/app/context';
import { articlesService, type Article } from '@/services/articles-service';
import { Button } from '@/components/ui/button';
import { AccessibleInputEnhanced } from '@/components/accessible/accessible-input-enhanced';
import { AccessibleTextarea } from '@/components/accessible/accessible-textarea';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  AlertTriangle,
  ArrowLeft,
  Save,
  X,
  Upload,
} from 'lucide-react';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';

interface ArticleFormData {
  name: string;
  category: 'nourriture' | 'hygiène' | 'bébé' | 'vêtements' | 'médical' | 'éducation' | 'autre';
  description: string;
  unit: string;
  stock: number;
  minStock: number;
  imageUrl?: string;
  imageKey?: string;
}

type ViewMode = 'list' | 'create' | 'edit';

const CATEGORIES = [
  { id: 'nourriture', label: 'Nourriture' },
  { id: 'hygiène', label: 'Hygiène' },
  { id: 'bébé', label: 'Bébé' },
  { id: 'vêtements', label: 'Vêtements' },
  { id: 'médical', label: 'Médical' },
  { id: 'éducation', label: 'Éducation' },
  { id: 'autre', label: 'Autre' },
];

export function ArticlesScreen() {
  const { user } = useApp();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState<ArticleFormData>({
    name: '',
    category: 'nourriture',
    description: '',
    unit: '',
    stock: 0,
    minStock: 0,
    imageUrl: undefined,
    imageKey: undefined,
  });

  const isAdmin = user?.role === 'administrator';

  // Load articles on mount
  useEffect(() => {
    const loadArticles = async () => {
      setLoading(true);
      try {
        const data = await articlesService.getAll();
        setArticles(data);
      } catch (error) {
        console.error('Error loading articles:', error);
      } finally {
        setLoading(false);
      }
    };
    loadArticles();
  }, []);

  // Filter articles
  const filteredArticles = articles.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || a.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Handlers
  const handleImageUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setUploadError('Veuillez sélectionner une image valide');
      return;
    }

    setUploading(true);
    setUploadError(null);
    try {
      // Use a temporary ID for upload or existing article ID
      const tempId = editingId || 'new-article';
      const { imageUrl, imageKey } = await articlesService.uploadImage(file, tempId);
      
      // If there was a previous image, delete it
      if (formData.imageKey) {
        try {
          await articlesService.deleteImage(formData.imageKey);
        } catch (err) {
          console.error('Error deleting old image:', err);
        }
      }

      setFormData((prev) => ({
        ...prev,
        imageUrl,
        imageKey,
      }));
    } catch (error: any) {
      console.error('Image upload error:', error);
      setUploadError(error.message || 'Erreur lors du téléchargement');
    } finally {
      setUploading(false);
    }
  };

  const handleCreateArticle = async () => {
    try {
      const newArticle = await articlesService.create({
        name: formData.name,
        category: formData.category,
        description: formData.description,
        unit: formData.unit,
        stock: formData.stock,
        minStock: formData.minStock,
        imageUrl: formData.imageUrl,
        imageKey: formData.imageKey,
      });
      setArticles([...articles, newArticle]);
      setFormData({
        name: '',
        category: 'nourriture',
        description: '',
        unit: '',
        stock: 0,
        minStock: 0,
        imageUrl: undefined,
        imageKey: undefined,
      });
      setViewMode('list');
    } catch (error) {
      console.error('Error creating article:', error);
    }
  };

  const handleUpdateArticle = async () => {
    if (!editingId) return;
    try {
      const updated = await articlesService.update(editingId, {
        name: formData.name,
        category: formData.category,
        description: formData.description,
        unit: formData.unit,
        stock: formData.stock,
        minStock: formData.minStock,
        imageUrl: formData.imageUrl,
        imageKey: formData.imageKey,
      });
      if (updated) {
        setArticles(articles.map((a) => (a.id === editingId ? updated : a)));
        setEditingId(null);
        setFormData({
          name: '',
          category: 'nourriture',
          description: '',
          unit: '',
          stock: 0,
          minStock: 0,
          imageUrl: undefined,
          imageKey: undefined,
        });
        setViewMode('list');
      }
    } catch (error) {
      console.error('Error updating article:', error);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    try {
      const success = await articlesService.delete(id);
      if (success) {
        setArticles(articles.filter((a) => a.id !== id));
        setShowDeleteConfirm(null);
      }
    } catch (error) {
      console.error('Error deleting article:', error);
    }
  };

  const startEdit = (article: Article) => {
    setEditingId(article.id);
    setFormData({
      name: article.name,
      category: article.category,
      description: article.description,
      unit: article.unit,
      stock: article.stock,
      minStock: article.minStock,
      imageUrl: article.imageUrl,
      imageKey: article.imageKey,
    });
    setUploadError(null);
    setViewMode('edit');
  };

  const startCreate = () => {
    setEditingId(null);
    setFormData({
      name: '',
      category: 'nourriture',
      description: '',
      unit: '',
      stock: 0,
      minStock: 0,
      imageUrl: undefined,
      imageKey: undefined,
    });
    setUploadError(null);
    setViewMode('create');
  };

  // Access denied
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Accès refusé</h1>
          <p className="text-muted-foreground">Vous n'avez pas les permissions pour accéder à cette page.</p>
        </div>
      </div>
    );
  }

  // Create/Edit view
  if (viewMode === 'create' || viewMode === 'edit') {
    return (
      <div className="min-h-screen bg-background pb-24 md:pb-8">
        <TopBar />
        <div className="px-4 pt-6 pb-8 max-w-2xl mx-auto">
          <button
            onClick={() => setViewMode('list')}
            className="flex items-center gap-2 text-primary hover:text-primary/90 font-medium mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour
          </button>
          <h1 className="text-3xl font-bold text-foreground mb-8">
            {viewMode === 'create' ? 'Créer un article' : "Modifier l'article"}
          </h1>
          <div className="space-y-5 bg-card rounded-xl p-6 shadow-sm border border-border">
            {/* Image Upload Section */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">Image de l'article</label>
              <div className="relative">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => e.target.files && handleImageUpload(e.target.files[0])}
                  className="hidden"
                  disabled={uploading}
                />
                <div className="flex gap-3 items-stretch">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="flex-1 flex items-center justify-center gap-2 bg-muted hover:bg-border border border-border rounded-xl p-4 transition-colors disabled:opacity-50"
                  >
                    <Upload className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      {uploading ? 'Téléchargement...' : 'Ajouter une image'}
                    </span>
                  </button>
                  {formData.imageUrl && (
                    <button
                      onClick={() => setFormData({ ...formData, imageUrl: undefined, imageKey: undefined })}
                      className="px-4 flex items-center justify-center bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-xl transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
                {uploadError && (
                  <p className="text-xs text-destructive mt-2">{uploadError}</p>
                )}
              </div>
              {formData.imageUrl && (
                <div className="mt-3 relative w-full h-40 bg-muted rounded-xl overflow-hidden border border-border">
                  <img src={formData.imageUrl || "/placeholder.svg"} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <AccessibleInputEnhanced
              id="article-name"
              label="Nom"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Nom de l'article"
              required
              language="ar-TN"
              className="bg-muted border-0 rounded-xl"
            />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Catégorie *</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      category: e.target.value as ArticleFormData['category'],
                    })
                  }
                  className="w-full bg-muted border-0 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
              <AccessibleInputEnhanced
                id="article-unit"
                label="Unité"
                type="text"
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                placeholder="sac, bouteille..."
                required
                language="ar-TN"
                className="bg-muted border-0 rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <AccessibleInputEnhanced
                id="article-stock"
                label="Stock"
                type="number"
                value={String(formData.stock)}
                onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                placeholder="0"
                required
                language="ar-TN"
                className="bg-muted border-0 rounded-xl"
              />
              <AccessibleInputEnhanced
                id="article-minstock"
                label="Stock Min"
                type="number"
                value={String(formData.minStock)}
                onChange={(e) => setFormData({ ...formData, minStock: parseInt(e.target.value) || 0 })}
                placeholder="0"
                language="ar-TN"
                className="bg-muted border-0 rounded-xl"
              />
            </div>
            <AccessibleTextarea
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Description de l'article..."
              language="ar-TN"
              className="bg-muted border-0 rounded-xl h-20"
            />
            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => (viewMode === 'create' ? handleCreateArticle() : handleUpdateArticle())}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                <Save className="w-4 h-4 mr-2" />
                Enregistrer
              </Button>
              <Button
                onClick={() => setViewMode('list')}
                variant="outline"
                className="flex-1"
              >
                <X className="w-4 h-4 mr-2" />
                Annuler
              </Button>
            </div>
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  // List view
  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <TopBar />
      <div className="px-4 pt-6 pb-8 max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Gestion des Articles
              </h1>
              <p className="text-muted-foreground">
                {articles.length} articles | {filteredArticles.length} affichés
              </p>
            </div>
            <Button onClick={startCreate} className="bg-primary hover:bg-primary/90">
              <Plus className="w-5 h-5 mr-2" />
              Nouvel article
            </Button>
          </div>

          <div className="space-y-4">
            <AccessibleInputEnhanced
              id="articles-search"
              label="Recherche"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher un article..."
              language="ar-TN"
              className="bg-card border-border rounded-xl"
            />
            <div className="flex gap-2 overflow-x-auto pb-2">
              {[{ id: 'all', label: 'Tous' }, ...CATEGORIES].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-border'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-muted rounded-xl h-48 animate-pulse" />
            ))}
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="text-center py-12">
            <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Aucun article trouvé</h3>
            <p className="text-muted-foreground">Essayez de modifier vos filtres ou créez un nouvel article.</p>
          </div>
        ) : (
          <>
            <div className="hidden md:block overflow-x-auto rounded-xl border border-border">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Image</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Nom</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Catégorie</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Stock</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredArticles.map((article) => (
                    <tr key={article.id} className="border-t border-border hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden flex items-center justify-center flex-shrink-0 shadow-sm border border-border">
                          {article.imageUrl ? (
                            <img src={article.imageUrl || "/placeholder.svg"} alt={article.name} className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon className="w-5 h-5 text-muted-foreground" />
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-foreground">{article.name}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {CATEGORIES.find((c) => c.id === article.category)?.label}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{article.stock} {article.unit}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => startEdit(article)}
                            className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setShowDeleteConfirm(article.id)}
                            className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden grid grid-cols-1 gap-3">
              {filteredArticles.map((article) => (
                <div key={article.id} className="bg-white rounded-xl overflow-hidden border border-border shadow-sm">
                  {article.imageUrl && (
                    <div className="w-full h-40 bg-muted overflow-hidden">
                      <img src={article.imageUrl || "/placeholder.svg"} alt={article.name} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-4">
                    <div className="mb-2">
                      <h3 className="font-semibold text-foreground">{article.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {CATEGORIES.find((c) => c.id === article.category)?.label}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{article.stock} {article.unit} en stock</p>
                    <p className="text-sm text-muted-foreground mb-3">{article.description}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEdit(article)}
                        className="flex-1 py-2 px-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                      >
                        <Edit2 className="w-4 h-4" />
                        Modifier
                      </button>
                      <button
                        onClick={() => setShowDeleteConfirm(article.id)}
                        className="flex-1 py-2 px-3 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
              <h3 className="text-xl font-bold text-foreground mb-2">Confirmer la suppression</h3>
              <p className="text-muted-foreground mb-6">
                Êtes-vous sûr de vouloir supprimer cet article ? Cette action est irréversible.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 py-3 px-4 bg-muted hover:bg-border text-foreground rounded-xl font-medium transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={() => handleDeleteArticle(showDeleteConfirm)}
                  className="flex-1 py-3 px-4 bg-destructive hover:bg-destructive/90 text-white rounded-xl font-medium transition-colors"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
