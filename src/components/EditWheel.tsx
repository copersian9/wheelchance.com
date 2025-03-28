import React from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { Button } from './Button';
import { supabase } from '../lib/supabase';
import type { Wheel, WheelLabel } from '../lib/types';

interface EditWheelProps {
  wheel: Wheel & { labels: WheelLabel[] };
  onClose: () => void;
  onSave: () => void;
}

export function EditWheel({ wheel, onClose, onSave }: EditWheelProps) {
  const [title, setTitle] = React.useState(wheel.title);
  const [description, setDescription] = React.useState(wheel.description || '');
  const [labels, setLabels] = React.useState(
    wheel.labels.map((l) => l.text)
  );
  const [isPublic, setIsPublic] = React.useState(wheel.is_public);
  const [saving, setSaving] = React.useState(false);

  const handleAddLabel = () => {
    setLabels([...labels, '']);
  };

  const handleRemoveLabel = (index: number) => {
    setLabels(labels.filter((_, i) => i !== index));
  };

  const handleLabelChange = (index: number, value: string) => {
    const newLabels = [...labels];
    newLabels[index] = value;
    setLabels(newLabels);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { error: wheelError } = await supabase
        .from('wheels')
        .update({
          title,
          description: description || null,
          is_public: isPublic,
        })
        .eq('id', wheel.id);

      if (wheelError) throw wheelError;

      // Delete existing labels
      const { error: deleteError } = await supabase
        .from('wheel_labels')
        .delete()
        .eq('wheel_id', wheel.id);

      if (deleteError) throw deleteError;

      // Insert new labels
      const { error: labelsError } = await supabase
        .from('wheel_labels')
        .insert(
          labels
            .filter(Boolean)
            .map((text, index) => ({
              wheel_id: wheel.id,
              text,
              position: index,
            }))
        );

      if (labelsError) throw labelsError;

      onSave();
    } catch (error) {
      console.error('Error updating wheel:', error);
    } finally {
      setSaving(false);
    }
  };

  const validLabels = labels.filter(Boolean);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Edit Wheel</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            className="shrink-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-4 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Labels
            </label>
            <div className="space-y-2">
              {labels.map((label, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={label}
                    onChange={(e) => handleLabelChange(index, e.target.value)}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRemoveLabel(index)}
                    className="shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              onClick={handleAddLabel}
              className="mt-2"
              size="sm"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Label
            </Button>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label className="ml-2 block text-sm text-gray-900">
              Make this wheel public
            </label>
          </div>
        </div>

        <div className="p-4 border-t flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving || !title || validLabels.length < 2}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </div>
  );
}