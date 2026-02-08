'use client';

import { Input } from "@/components/ui/input"
import { ImageIcon } from 'lucide-react';

import { useState, useEffect } from 'react';
import React from 'react';
import { X, Package, Plus, Minus, Upload, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { packsService, type Pack } from '@/services/packs-service';
import { AccessibleInputEnhanced } from '@/components/accessible/accessible-input-enhanced';
import { AccessibleTextarea } from '@/components/accessible/accessible-textarea';

interface DistributedPack {
  packId: string;
  packName: string;
  quantity: number;
}

interface Family {
  id: string;
  name: string;
  address: string;
  members?: number;
  priority?: 'critical' | 'high' | 'normal';
}

interface VisitRegistrationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  family: Family;
  onVisitSubmitted?: (data: VisitData) => void;
  isSaving?: boolean;
}

export interface VisitData {
  familyId: string;
  date: string;
  distributedPacks: DistributedPack[];
  description: string;
  notes: string;
  timestamp: string;
  images?: string[]; // Base64 encoded images
}

const initialAvailablePacks: Pack[] = [];

export function VisitRegistrationDrawer({
  isOpen,
  onClose,
  family,
  onVisitSubmitted,
  isSaving = false,
}: VisitRegistrationDrawerProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    distributedPacks: [] as DistributedPack[],
    description: '',
    notes: '',
    images: [] as string[],
  });

  const familyId = family.id;
  const familyName = family.name;
  const familyAddress = family.address;
  const numberOfMembers = family.members;
  const priority = family.priority;

  const addPack = (pack: Pack) => {
    setFormData((prev) => ({
      ...prev,
      distributedPacks: [
        ...prev.distributedPacks,
        { packId: pack.id, packName: pack.name, quantity: 1 }
      ],
    }));
  };

  const removePack = (packId: string) => {
    setFormData((prev) => ({
      ...prev,
      distributedPacks: prev.distributedPacks.filter((p) => p.packId !== packId),
    }));
  };

  const updatePackQuantity = (packId: string, quantity: number) => {
    setFormData((prev) => ({
      ...prev,
      distributedPacks: prev.distributedPacks.map((p) =>
        p.packId === packId ? { ...p, quantity: Math.max(1, quantity) } : p
      ),
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const base64 = event.target?.result as string;
          setFormData((prev) => ({
            ...prev,
            images: [...prev.images, base64],
          }));
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const [availablePacks, setAvailablePacks] = useState<Pack[]>([]);

  // Load available packs on mount
  React.useEffect(() => {
    const loadPacks = async () => {
      try {
        const packs = await packsService.getAll();
        setAvailablePacks(packs);
      } catch (error) {
        console.error('Error loading packs:', error);
      }
    };
    if (isOpen) {
      loadPacks();
    }
  }, [isOpen]);

  const handleSave = async () => {
    if (formData.distributedPacks.length === 0) {
      alert('Veuillez sélectionner au moins un pack à distribuer');
      return;
    }

    const visitData: VisitData = {
      familyId: family.id,
      date: formData.date,
      distributedPacks: formData.distributedPacks,
      description: formData.description,
      notes: formData.notes,
      timestamp: new Date().toISOString(),
      images: formData.images.length > 0 ? formData.images : undefined,
    };

    try {
      if (onVisitSubmitted) {
        onVisitSubmitted(visitData);
      }
      // Reset form after successful save
      setFormData({
        date: new Date().toISOString().split('T')[0],
        distributedPacks: [],
        description: '',
        notes: '',
        images: [],
      });
      onClose();
    } catch (error) {
      console.error('Error saving visit:', error);
      alert('Erreur lors de l\'enregistrement');
    }
  };

  const availablePacksToAdd = availablePacks.filter(
    (pack) => !formData.distributedPacks.find((p) => p.packId === pack.id)
  );

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-40 animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-card text-card-foreground shadow-2xl z-50 overflow-y-auto animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-border p-4 flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-foreground">{family.name}</h2>
            <p className="text-sm text-muted-foreground mt-1">{family.address}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-5">
          {/* Family Quick Info */}
          <div className="bg-muted rounded-lg p-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-muted-foreground font-medium mb-1">Membres</p>
                <p className="font-semibold text-foreground">{family.members || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium mb-1">Priorité</p>
                <span className={`text-xs font-bold px-2 py-1 rounded-md inline-block ${
                  family.priority === 'critical' ? 'bg-red-100 text-red-700' :
                  family.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {family.priority === 'critical' ? 'Critique' :
                   family.priority === 'high' ? 'Élevée' : 'Normale'}
                </span>
              </div>
            </div>
          </div>

          {/* Date */}
          <AccessibleInputEnhanced
            id="visit-date"
            label="Date de la visite"
            type="date"
            value={formData.date}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, date: e.target.value }))
            }
            required
            language="ar-TN"
            className="bg-muted border-0 rounded-lg text-base w-full"
          />

          {/* Packs Distribués */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Packs distribués *
            </label>

            {/* Selected Packs */}
            {formData.distributedPacks.length === 0 ? (
              <div className="bg-muted rounded-lg p-3 text-center text-xs text-muted-foreground mb-3">
                Aucun pack sélectionné
              </div>
            ) : (
              <div className="space-y-2 mb-3">
                {formData.distributedPacks.map((pack) => (
                  <div
                    key={pack.packId}
                    className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2 flex-1">
                      <Package className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <p className="text-sm font-medium text-foreground">{pack.packName}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 bg-white rounded border border-border">
                        <button
                          onClick={() => updatePackQuantity(pack.packId, pack.quantity - 1)}
                          className="p-1 hover:bg-muted transition-colors"
                          disabled={pack.quantity <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold">{pack.quantity}</span>
                        <button
                          onClick={() => updatePackQuantity(pack.packId, pack.quantity + 1)}
                          className="p-1 hover:bg-muted transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removePack(pack.packId)}
                        className="text-xs font-medium text-red-600 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Available Packs */}
            {availablePacksToAdd.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Ajouter un pack:</p>
                {availablePacksToAdd.map((pack) => (
                  <button
                    key={pack.id}
                    onClick={() => addPack(pack)}
                    className="w-full bg-white border border-border rounded-lg p-3 text-left hover:bg-muted transition-colors text-sm"
                  >
                    <p className="font-medium text-foreground">{pack.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{pack.description}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Photos */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Photos de la visite
            </label>

            {/* Image Gallery */}
            {formData.images.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mb-3">
                {formData.images.map((image, index) => (
                  <div
                    key={index}
                    className="relative rounded-lg overflow-hidden bg-muted border border-border aspect-square group"
                  >
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`Photo ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-200"
                    >
                      <Trash2 className="w-5 h-5 text-white" />
                    </button>
                    <span className="absolute top-1 right-1 bg-black/50 text-white text-xs rounded px-1.5 py-0.5">
                      {index + 1}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Upload Button */}
            <label className="block">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <div className="border-2 border-dashed border-border rounded-lg p-4 text-center cursor-pointer hover:bg-muted/50 transition-colors">
                <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">Ajouter des photos</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Cliquez ou glissez des images
                </p>
                {formData.images.length > 0 && (
                  <p className="text-xs text-primary mt-2 font-medium">
                    {formData.images.length} photo{formData.images.length > 1 ? 's' : ''} ajoutée{formData.images.length > 1 ? 's' : ''}
                  </p>
                )}
              </div>
            </label>
          </div>

          {/* Description */}
          <AccessibleTextarea
            label="Description"
            value={formData.description}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                description: e.target.value,
              }))
            }
            placeholder="Observations notees pendant la visite"
            language="ar-TN"
            className="bg-muted border-0 rounded-lg text-sm h-20"
          />

          {/* Notes */}
          <AccessibleTextarea
            label="Notes supplementaires"
            value={formData.notes}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                notes: e.target.value,
              }))
            }
            placeholder="Informations additionnelles"
            language="ar-TN"
            className="bg-muted border-0 rounded-lg text-sm h-20"
          />
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-border p-4 space-y-2">
          <Button
            onClick={handleSave}
            disabled={isSaving || formData.distributedPacks.length === 0}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2.5 rounded-lg"
          >
            {isSaving ? 'Enregistrement...' : 'Enregistrer'}
          </Button>
          <Button
            onClick={onClose}
            variant="outline"
            className="w-full bg-transparent"
          >
            Annuler
          </Button>
        </div>
      </div>
    </>
  );
}
