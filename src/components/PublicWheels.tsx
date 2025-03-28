import React from 'react';
import { Dices, Plus, Pencil, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Button } from './Button';
import type { Wheel, WheelLabel, WheelSpin, Category } from '../lib/types';
import { cn } from '../lib/utils';
import { WheelCanvas } from './WheelCanvas';
import { WinnerModal } from './WinnerModal';
import { getWheelColors } from '../lib/utils';
import { useAuthStore } from '../lib/store';
import { Filter, Grid, List } from 'lucide-react';
import { toast } from 'react-hot-toast';

export function PublicWheels() {
  const [wheels, setWheels] = React.useState<(Wheel & { labels: WheelLabel[] })[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const [loading, setLoading] = React.useState(true);
  const [showPreview, setShowPreview] = React.useState<Record<string, boolean>>({});
  const [activeWheel, setActiveWheel] = React.useState<string | null>(null);
  const [spinningWheels, setSpinningWheels] = React.useState<Record<string, boolean>>({});
  const [selectedLabel, setSelectedLabel] = React.useState<string | null>(null);
  const [showWinner, setShowWinner] = React.useState(false);
  const [editingWheel, setEditingWheel] = React.useState<string | null>(null);
  const [editLabels, setEditLabels] = React.useState<string[]>([]);
  const [deselectedLabels, setDeselectedLabels] = React.useState<Record<string, string[]>>({});
  const [newLabel, setNewLabel] = React.useState<Record<string, string>>({});
  const user = useAuthStore((state) => state.user);

  React.useEffect(() => {
    loadCategories();
  }, []); 

  React.useEffect(() => {
    loadPublicWheels();
  }, [selectedCategory]);

  async function loadCategories() {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  }

  async function loadPublicWheels() {
    try {
      setLoading(true);
      let query = supabase
        .from('wheels')
        .select(`
          *,
          labels:wheel_labels!wheel_labels_wheel_id_fkey(*),
          category:categories(*)
        `)
        .eq('is_public', true)
        .order('created_at', { ascending: false });

      if (selectedCategory !== 'all') {
        query = query.eq('category_id', selectedCategory);
      }

      const { data: wheels, error: wheelsError } = await query;

      if (wheelsError) throw wheelsError;
      if (!wheels) {
        toast.error('Error loading public wheels');
        return;
      }
      setWheels(wheels || []);
      const previewState = wheels.reduce((acc, wheel) => ({
        ...acc,
        [wheel.id]: false
      }), {});
      setShowPreview(previewState);
    } catch (error) {
      console.error('Error loading public wheels:', error);
      toast.error('Error loading public wheels');
    } finally {
      setLoading(false);
    }
  }

  async function recordSpin(wheelId: string, winnerLabel: string, duration: number) {
    if (!user) return;

    try {
      await supabase.from('wheel_spins').insert({
        wheel_id: wheelId,
        user_id: user.id,
        winner_label: winnerLabel,
        spin_duration: duration
      });
    } catch (error) {
      console.error('Error recording spin:', error);
    }
  }

  const handleEditWheel = (wheel: Wheel & { labels: WheelLabel[] }) => {
    setEditingWheel(wheel.id);
    setEditLabels(wheel.labels.map(l => l.text));
  };

  const handleAddLabel = () => {
    setEditLabels([...editLabels, '']);
  };

  const handleRemoveLabel = (index: number) => {
    setEditLabels(editLabels.filter((_, i) => i !== index));
  };

  const handleLabelChange = (index: number, value: string) => {
    const newLabels = [...editLabels];
    newLabels[index] = value;
    setEditLabels(newLabels);
  };

  const handleSaveLabels = async (wheelId: string) => {
    try {
      await supabase
        .from('wheel_labels')
        .delete()
        .eq('wheel_id', wheelId);

      await supabase
        .from('wheel_labels')
        .insert(
          editLabels
            .filter(Boolean)
            .map((text, index) => ({
              wheel_id: wheelId,
              text,
              position: index,
            }))
        );

      setEditingWheel(null);
      loadPublicWheels();
      toast.success('Wheel updated successfully');
    } catch (error) {
      console.error('Error updating wheel:', error);
      toast.error('Failed to update wheel');
    }
  };

  const handleSpinWheel = (wheel: Wheel & { labels: WheelLabel[] }) => {
    setActiveWheel(wheel.id);
    setShowWinner(false);
    setSelectedLabel(null);
    setSpinningWheels({});
    setTimeout(() => {
      setSpinningWheels(prev => ({ ...prev, [wheel.id]: true }));
    }, 50);
  };

  const handleCloneWheel = (wheel: Wheel & { labels: WheelLabel[] }) => {
    if (!user) {
      toast.error('Please sign in to save wheels to your account');
      return;
    }
    cloneWheel(wheel);
  };

  const cloneWheel = async (wheel: Wheel & { labels: WheelLabel[] }) => {
    try {
      const { data: newWheel, error } = await supabase
        .from('wheels')
        .insert({
          ...wheel,
          id: undefined,
          user_id: user?.id,
          title: `Copy of ${wheel.title}`
        })
        .select()
        .single();

      if (error) throw error;
      toast.success('Wheel cloned successfully! Check your wheels.');
    } catch (error) {
      console.error('Error cloning wheel:', error);
      toast.error('Failed to clone wheel');
    }
  };

  const handleLabelClick = (wheelId: string, label: string) => {
    setDeselectedLabels(prev => {
      const currentDeselected = prev[wheelId] || [];
      const newDeselected = currentDeselected.includes(label)
        ? currentDeselected.filter(l => l !== label)
        : [...currentDeselected, label];
      return { ...prev, [wheelId]: newDeselected };
    });
  };

  const getActiveLabels = (wheel: Wheel & { labels: WheelLabel[] }) => {
    const deselected = deselectedLabels[wheel.id] || [];
    return wheel.labels
      .sort((a, b) => (a.position || 0) - (b.position || 0))
      .map(l => l.text)
      .filter(label => !deselected.includes(label));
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
        <h3 className="mt-2 text-sm font-semibold text-gray-900">No public wheels yet</h3>
        <p className="mt-1 text-sm text-gray-500">
          Be the first to share a wheel with the community!
        </p>
      </div>
    );
  }

  const filteredWheels = selectedCategory === 'all' 
    ? wheels 
    : wheels.filter(wheel => wheel.category_id === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setActiveWheel(null);
              setShowPreview({});
              setSpinningWheels({});
            }}
            className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <Filter className="h-5 w-5 text-gray-400" />
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => {
              setViewMode('grid');
              setActiveWheel(null);
              setShowPreview({});
              setSpinningWheels({});
            }}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => {
              setViewMode('list');
              setActiveWheel(null);
              setShowPreview({});
              setSpinningWheels({});
            }}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className={cn(
        'gap-6',
        viewMode === 'grid' ? 'grid sm:grid-cols-2 lg:grid-cols-3' : 'space-y-6'
      )}>
        {filteredWheels.map((wheel) => {
          const isActive = activeWheel === wheel.id;
          return (
            <div
              key={wheel.id}
              className={`bg-white rounded-lg border shadow-sm transition-shadow overflow-hidden ${
                isActive ? 'border-blue-500 ring-2 ring-blue-500' : 'border-gray-200 hover:shadow-md hover:border-blue-300'
              }`}
            >
              <div className="p-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {wheel.title}
                  </h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {categories.find(c => c.id === wheel.category_id)?.name}
                  </span>
                  {wheel.description && (
                    <p className="mt-1 text-sm text-gray-500">
                      {wheel.description}
                    </p>
                  )}
                </div>
                
                <div className="mt-4 space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">
                      Labels ({wheel.labels.length})
                    </p>
                    {editingWheel === wheel.id ? (
                      <div className="space-y-2 mt-2">
                        {editLabels.map((label, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <input
                              type="text"
                              value={label}
                              onChange={(e) => handleLabelChange(index, e.target.value)}
                              className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                              placeholder={`Label ${index + 1}`}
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
                        <div className="flex gap-2 mt-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleAddLabel}
                            className="flex-1"
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Label
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleSaveLabels(wheel.id)}
                            className="flex-1"
                          >
                            Save Changes
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-2 flex flex-wrap gap-2 mb-4">
                        <div className="flex items-center gap-2 w-full mb-2">
                          <input
                            type="text"
                            value={newLabel[wheel.id] || ''}
                            onChange={(e) => setNewLabel(prev => ({ ...prev, [wheel.id]: e.target.value }))}
                            placeholder="Add new label"
                            className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              if (newLabel[wheel.id]?.trim()) {
                                handleEditWheel(wheel);
                                setEditLabels([...wheel.labels.map(l => l.text), newLabel[wheel.id].trim()]);
                                setNewLabel(prev => ({ ...prev, [wheel.id]: '' }));
                              }
                            }}
                            className="shrink-0"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        {wheel.labels.map((label) => (
                          <button
                            type="button"
                            onClick={() => handleLabelClick(wheel.id, label.text)}
                            key={label.id}
                            className={cn(
                              "inline-flex items-center justify-between rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset transition-colors gap-2",
                              !deselectedLabels[wheel.id]?.includes(label.text)
                                ? "bg-blue-50 text-blue-700 ring-blue-700/10 hover:bg-blue-100"
                                : "bg-gray-100 text-gray-500 ring-gray-500/10"
                            )}
                          >
                            {label.text}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditWheel(wheel);
                                setEditLabels(wheel.labels.map(l => l.text).filter(text => text !== label.text));
                              }}
                              className="ml-1 hover:text-red-500"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </button>
                        ))}
                      </div>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowPreview(prev => ({
                        ...prev,
                        [wheel.id]: !prev[wheel.id]
                      }))}
                      className="w-full mb-4"
                    >
                      {showPreview[wheel.id] ? 'Hide Preview' : 'Show Preview'}
                    </Button>
                  </div>

                  {(isActive || showPreview[wheel.id]) ? (
                    <div className="space-y-4">
                      <WheelCanvas
                        wheelId={wheel.id}
                        labels={getActiveLabels(wheel)}
                        colors={getWheelColors(wheel.labels.length)}
                        spinning={spinningWheels[wheel.id] || false}
                        onSpinComplete={async (label, duration) => {
                          setSpinningWheels(prev => ({ ...prev, [wheel.id]: false }));
                          setSelectedLabel(label);
                          try {
                            await recordSpin(wheel.id, label, duration);
                            setShowWinner(true);
                          } catch (error) {
                            console.error('Error handling spin completion:', error);
                          }
                        }}
                      />
                      <Button
                        onClick={() => handleSpinWheel(wheel)}
                        className="w-full mt-4"
                        disabled={spinningWheels[wheel.id]}
                      >
                        {spinningWheels[wheel.id] ? 'Spinning...' : 'Spin Again!'}
                      </Button>
                      {showWinner && selectedLabel && (
                        <WinnerModal
                          winner={selectedLabel}
                          onClose={() => {
                            setShowWinner(false);
                            setSelectedLabel(null);
                          }}
                        />
                      )}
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
              <div className="border-t p-4 bg-gray-50">
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCloneWheel(wheel)}
                  >
                    Save to My Wheels
                  </Button>
                  {!user && (
                    <p className="text-sm text-gray-500">
                      Sign in to save wheels
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {!user && (
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-center text-blue-800">
            Sign in to save wheels, track history, and create your own custom wheels!
          </p>
        </div>
      )}
    </div>
  );
}