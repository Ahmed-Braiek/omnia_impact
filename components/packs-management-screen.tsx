'use client';

import { Input } from "@/components/ui/input"

import { useState, useEffect } from 'react';
import { useApp } from '@/app/context';
import { packsService, type Pack, type PackItem } from '@/services/packs-service';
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
  Package,
} from 'lucide-react';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';

interface PackFormData {
  name: string;
  description: string;
  category: 'basic' | 'medical' | 'food' | 'education' | 'emergency';
  items: PackItem[];
}

type ViewMode = 'list' | 'create' | 'edit' | 'view';

const CATEGORIES = [
  { id: 'basic', label: 'Basique' },
  { id: 'medical', label: 'Médical' },
  { id: 'food', label: 'Alimentation' },
  { id: 'education', label: 'Éducation' },
  { id: 'emergency', label: 'Urgence' },
];

export function PacksManagementScreen() {
  const { user } = useApp();
  const [packs, setPacks] = useState<Pack[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<PackFormData>({
    name: '',
    description: '',
    category: 'basic',
    items: [],
  });

  const isAdmin = user?.role === 'administrator';

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [packsData, articlesData] = await Promise.all([
          packsService.getAll(),
          articlesService.getAll(),
        ]);
        setPacks(packsData);
        setArticles(articlesData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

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

  const filteredPacks = packs
    .filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  const handleCreatePack = async () => {
    try {
      const newPack = await packsService.create(formData);
      setPacks([...packs, newPack]);
      setFormData({ name: '', description: '', category: 'basic', items: [] });
      setViewMode('list');
    } catch (error) {
      console.error('Error creating pack:', error);
    }
  };

  const handleUpdatePack = async () => {
    if (!editingId) return;
    try {
      const updated = await packsService.update(editingId, formData);
      if (updated) {
        setPacks(packs.map((p) => (p.id === editingId ? updated : p)));
        setEditingId(null);
        setFormData({ name: '', description: '', category: 'basic', items: [] });
        setViewMode('list');
      }
    } catch (error) {
      console.error('Error updating pack:', error);
    }
  };

  const handleDeletePack = async (id: string) => {
    try {
      const success = await packsService.delete(id);
      if (success) {
        setPacks(packs.filter((p) => p.id !== id));
        setShowDeleteConfirm(null);
      }
    } catch (error) {
      console.error('Error deleting pack:', error);
    }
  };

  const startEdit = (pack: Pack) => {
    setEditingId(pack.id);
    setFormData({
      name: pack.name,
      description: pack.description,
      category: pack.category,
      items: [...pack.items],
    });
    setViewMode('edit');
  };

  const startCreate = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', category: 'basic', items: [] });
    setViewMode('create');
  };

  const toggleArticle = (articleId: string) => {
    setFormData((prev) => {
      const existingItem = prev.items.find((i) => i.articleId === articleId);
      if (existingItem) {
        return {
          ...prev,
          items: prev.items.filter((i) => i.articleId !== articleId),
        };
      }
      return {
        ...prev,
        items: [...prev.items, { articleId, quantity: 1 }],
      };
    });
  };

  const updateItemQuantity = (articleId: string, quantity: number) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((i) => (i.articleId === articleId ? { ...i, quantity } : i)),
    }));
  };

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
            {viewMode === 'create' ? 'Créer un pack' : 'Modifier le pack'}
          </h1>

          <div className="space-y-6">
            {/* Pack details */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Nom *</label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nom du pack"
                  className="bg-muted border-0 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Catégorie *</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      category: e.target.value as PackFormData['category'],
                    })
                  }
                  className="w-full bg-muted border-0 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Description du pack..."
                  rows={2}
                  className="w-full bg-muted border-0 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
            </div>

            {/* Articles selection */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Articles ({formData.items.length})</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {articles.map((article) => {
                  const item = formData.items.find((i) => i.articleId === article.id);
                  return (
                    <div key={article.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <input
                        type="checkbox"
                        checked={!!item}
                        onChange={() => toggleArticle(article.id)}
                        className="w-5 h-5 rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{article.name}</p>
                        <p className="text-xs text-muted-foreground">{article.unit}</p>
                      </div>
                      {item && (
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItemQuantity(article.id, parseInt(e.target.value) || 0)}
                          min="0"
                          className="w-16 px-2 py-1 bg-white border border-border rounded text-sm"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={() => (viewMode === 'create' ? handleCreatePack() : handleUpdatePack())}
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
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Gestion des Packs
              </h1>
              <p className="text-muted-foreground">
                {packs.length} packs | {filteredPacks.length} affichés
              </p>
            </div>
            <Button onClick={startCreate} className="bg-primary hover:bg-primary/90">
              <Plus className="w-5 h-5 mr-2" />
              Nouveau pack
            </Button>
          </div>

          {/* Search & Filters */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Rechercher un pack..."
                className="pl-12 bg-white border-border rounded-xl"
              />
            </div>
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

        {/* Packs Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-muted rounded-xl h-48 animate-pulse" />
            ))}
          </div>
        ) : filteredPacks.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Aucun pack trouvé</h3>
            <p className="text-muted-foreground">Essayez de modifier vos filtres ou créez un nouveau pack.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPacks.map((pack) => (
              <div key={pack.id} className="bg-white rounded-xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{pack.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {CATEGORIES.find((c) => c.id === pack.category)?.label}
                    </p>
                  </div>
                  <span className="text-xs font-bold bg-primary/10 text-primary px-2 py-1 rounded">
                    {pack.items.length} articles
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{pack.description}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(pack)}
                    className="flex-1 py-2 px-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm"
                  >
                    <Edit2 className="w-4 h-4" />
                    Modifier
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(pack.id)}
                    className="flex-1 py-2 px-3 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Delete Confirmation Dialog */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
              <h3 className="text-xl font-bold text-foreground mb-2">Confirmer la suppression</h3>
              <p className="text-muted-foreground mb-6">
                Êtes-vous sûr de vouloir supprimer ce pack ? Cette action est irréversible.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 py-3 px-4 bg-muted hover:bg-border text-foreground rounded-xl font-medium transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={() => handleDeletePack(showDeleteConfirm)}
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
