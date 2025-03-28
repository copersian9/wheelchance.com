import React from 'react';
import { Dices, Pencil, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Button } from './Button';
import type { Wheel, WheelLabel } from '../lib/types';
import { WheelCanvas } from './WheelCanvas';
import { WinnerModal } from './WinnerModal';
import { EditWheel } from './EditWheel';
import { getWheelColors } from '../lib/utils';

export function WheelList() {
  const [wheels, setWheels] = React.useState<(Wheel & { labels: WheelLabel[] })[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [activeWheel, setActiveWheel] = React.useState<string | null>(null);
  const [spinning, setSpinning] = React.useState(false);
  const [selectedLabel, setSelectedLabel] = React.useState<string | null>(null);
  const [showWinner, setShowWinner] = React.useState(false);
  const [editingWheel, setEditingWheel] = React.useState<(Wheel & { labels: WheelLabel[] }) | null>(null);

  React.useEffect(() => {
    loadWheels();
  }, []);

  async function loadWheels() {
    try {
      const { data: wheels, error: wheelsError } = await supabase
        .from('wheels')
        .select(`
          *,
          labels:wheel_labels(*)
        `)
        .order('created_at', { ascending: false });

      if (wheelsError) throw wheelsError;
      setWheels(wheels || []);
    } catch (error) {
      console.error('Error loading wheels:', error);
    } finally {
      setLoading(false);
    }
  }

  async function deleteWheel(id: string) {
    try {
      const { error } = await supabase
        .from('wheels')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      setWheels(wheels.filter(wheel => wheel.id !== id));
    } catch (error) {
      console.error('Error deleting wheel:', error);
    }
  }

  const handleSpinWheel = (wheel: Wheel & { labels: WheelLabel[] }) => {
    setActiveWheel(wheel.id);
    setSpinning(true);
    setSelectedLabel(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (wheels.length === 0) {
    return (
      <div className="text-center py-8">
        <Dices className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-semibold text-gray-900">No wheels</h3>
        <p className="mt-1 text-sm text-gray-500">
          Get started by creating a new wheel.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {wheels.map((wheel) => {
          const isActive = activeWheel === wheel.id;
          return (
            <div
              key={wheel.id}
              className={`bg-white rounded-lg border shadow-sm transition-shadow overflow-hidden ${
                isActive ? 'border-blue-500 ring-2 ring-blue-500' : 'border-gray-200 hover:shadow-md'
              }`}
            >
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {wheel.title}
                    </h3>
                    {wheel.description && (
                      <p className="mt-1 text-sm text-gray-500">
                        {wheel.description}
                      </p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-gray-500"
                      onClick={() => setEditingWheel(wheel)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => deleteWheel(wheel.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="mt-4 space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">
                      {wheel.labels.length} labels
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {wheel.labels.map((label) => (
                        <span
                          key={label.id}
                          className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10"
                        >
                          {label.text}
                        </span>
                      ))}
                    </div>
                  </div>

                  {isActive ? (
                    <div className="space-y-4">
                      <WheelCanvas
                        wheelId={wheel.id}
                        labels={wheel.labels.map((l) => l.text)}
                        colors={getWheelColors(wheel.labels.length)}
                        spinning={spinning}
                        onSpinComplete={(label) => {
                          setSpinning(false);
                          setSelectedLabel(label);
                          setShowWinner(true);
                        }}
                      />
                      {showWinner && selectedLabel && (
                        <WinnerModal
                          winner={selectedLabel}
                          onClose={() => setShowWinner(false)}
                        />
                      )}
                      <WheelStats wheel={wheel} />
                      <div className="border-t pt-4 mt-4">
                        <h3 className="font-medium text-gray-900 mb-4">Share Wheel</h3>
                        <ShareWheel wheelId={wheel.id} title={wheel.title} />
                      </div>
                      <WheelStats wheel={wheel} />
                    </div>
                  ) : (
                    <Button
                      onClick={() => handleSpinWheel(wheel)}
                      className="w-full"
                    >
                      Spin This Wheel
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {editingWheel && (
        <EditWheel
          wheel={editingWheel}
          onClose={() => setEditingWheel(null)}
          onSave={() => {
            loadWheels();
            setEditingWheel(null);
          }}
        />
      )}
    </div>
  );
}