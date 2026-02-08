'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/app/context';
import { packsService, type Pack } from '@/services/packs-service';
import { articlesService, type Article } from '@/services/articles-service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Plus,
  Trash2,
  AlertTriangle,
  ChevronDown,
  Package,
  CheckCircle,
  ImageIcon,
} from 'lucide-react';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import type { PackItem } from '@/lib/types';

const MOCK_ARTICLES = [
  { id: '1', name: 'Article 1' },
  { id: '2', name: 'Article 2' },
  { id: '3', name: 'Article 3' },
];

const calculatePackTotalItems = (pack: Pack): number => {
  return pack.items.reduce((sum, item) => sum + item.quantity, 0);
};

export function PacksScreen() {
  const { user } = useApp();
  const [packs, setPacks] = useState<Pack[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPackId, setSelectedPackId] = useState<string | null>(null);
  const [newPackName, setNewPackName] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const isAdmin = user?.role === 'administrator';

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [packsData, articlesData] = await Promise.all([
          packsService.getAll(),
          articlesService.getAll(),
        ]);
        setPacks(packsData);
        setArticles(articlesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Accès refusé</h1>
          <p className="text-muted-foreground">
            Vous n'avez pas les permissions pour accéder à cette page.
          </p>
        </div>
      </div>
    );
  }

  const handleDeletePack = async (id: string) => {
    try {
      await packsService.delete(id);
      setPacks(packs.filter((p) => p.id !== id));
      setShowDeleteConfirm(null);
    } catch (error) {
      console.error('Error deleting pack:', error);
    }
  };

  const calculatePackTotalItems = (pack: Pack): number => {
    return pack.items.reduce((total, item) => total + item.quantity, 0);
  };

  const totalItems = packs.reduce(
    (sum, p) => sum + calculatePackTotalItems(p),
    0
  );

  const getArticleImage = (articleId: string): string | undefined => {
    return articles.find(a => a.id === articleId)?.imageUrl;
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <TopBar />

      {/* Content */}
      <div className="px-4 pt-6 pb-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Gestion des Packs
              </h1>
              <p className="text-muted-foreground">
                {packs.length} packs créés | {totalItems} articles au total
              </p>
            </div>
            <Button
              onClick={() => setShowCreateModal(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl text-base h-auto w-full md:w-auto"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nouveau Pack
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Packs créés</p>
            <p className="text-3xl font-bold text-foreground">{packs.length}</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Articles inclus</p>
            <p className="text-3xl font-bold text-foreground">{totalItems}</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Packs actifs</p>
            <p className="text-3xl font-bold text-primary">
              {packs.filter((p) => p.status === 'actif').length}
            </p>
          </div>
        </div>

        {/* Packs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packs.map((pack) => (
            <div
              key={pack.id}
              className={`rounded-xl overflow-hidden border shadow-sm transition-all hover:shadow-md ${
                pack.status === 'actif'
                  ? 'bg-white border-border'
                  : 'bg-muted/50 border-muted opacity-75'
              }`}
            >
              {/* Pack Header */}
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-6 border-b border-border">
                <div className="flex items-start justify-between mb-3">
                  <Package className="w-8 h-8 text-primary" />
                  {pack.status === 'actif' && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      Actif
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1">
                  {pack.name}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {pack.description}
                </p>
              </div>

              {/* Pack Content */}
              <div className="p-6 space-y-4">
                {/* Items Summary */}
                <div className="bg-muted rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-2">Articles</p>
                  <div className="space-y-2">
                    {pack.items.slice(0, 3).map((item) => {
                      const article = MOCK_ARTICLES.find((a) => a.id === item.articleId);
                      return (
                        <div
                          key={item.articleId}
                          className="flex justify-between text-sm"
                        >
                          <span className="text-foreground font-medium truncate">
                            {article?.name}
                          </span>
                          <span className="text-muted-foreground">
                            x{item.quantity}
                          </span>
                        </div>
                      );
                    })}
                    {pack.items.length > 3 && (
                      <p className="text-xs text-muted-foreground pt-2 border-t border-border">
                        +{pack.items.length - 3} articles
                      </p>
                    )}
                  </div>
                </div>

                {/* Pack Stats */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-primary/5 rounded-lg p-3 text-center">
                    <p className="text-muted-foreground text-xs">Articles</p>
                    <p className="font-bold text-primary">
                      {pack.items.length}
                    </p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-3 text-center">
                    <p className="text-muted-foreground text-xs">Unités</p>
                    <p className="font-bold text-primary">
                      {calculatePackTotalItems(pack)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 py-4 border-t border-border flex gap-2">
                <button className="flex-1 py-2 px-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg font-medium text-sm transition-colors">
                  Modifier
                </button>
                <div className="relative">
                  {showDeleteConfirm === pack.id && (
                    <div className="absolute bottom-full right-0 mb-2 bg-destructive text-destructive-foreground text-xs rounded-lg p-2 whitespace-nowrap z-10">
                      Confirmer la suppression?
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => handleDeletePack(pack.id)}
                          className="px-2 py-1 bg-white text-destructive rounded font-medium text-xs hover:bg-muted"
                        >
                          Oui
                        </button>
                        <button
                          onClick={() => setShowDeleteConfirm(null)}
                          className="px-2 py-1 bg-destructive/20 rounded font-medium text-xs hover:bg-destructive/30"
                        >
                          Non
                        </button>
                      </div>
                    </div>
                  )}
                  <button
                    onClick={() =>
                      setShowDeleteConfirm(
                        showDeleteConfirm === pack.id ? null : pack.id
                      )
                    }
                    className="py-2 px-3 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-lg font-medium text-sm transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {packs.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center border border-border shadow-sm">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Aucun pack créé. Commencez par créer votre premier pack.
            </p>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Créer un nouveau pack
            </h2>
            <p className="text-muted-foreground mb-6">
              Donnez un nom à votre pack. Vous pourrez ajouter les articles
              ensuite.
            </p>
            <Input
              type="text"
              placeholder="Nom du pack (ex. Pack d'urgence)"
              value={newPackName}
              onChange={(e) => setNewPackName(e.target.value)}
              className="bg-muted border-0 rounded-xl mb-6"
            />
            <div className="flex gap-3">
              <Button
                onClick={() => setShowCreateModal(false)}
                variant="outline"
                className="flex-1"
              >
                Annuler
              </Button>
              <Button
                onClick={() => {
                  if (newPackName.trim()) {
                    // Create new pack logic here
                    setNewPackName('');
                    setShowCreateModal(false);
                  }
                }}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Créer
              </Button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
