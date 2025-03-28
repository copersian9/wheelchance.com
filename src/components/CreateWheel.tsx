import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from './Button';
import { WheelCanvas } from './WheelCanvas';
import { WinnerModal } from './WinnerModal';
import { getWheelColors } from '../lib/utils';
import { supabase } from '../lib/supabase';
import { wheelTypes } from '../lib/wheelTypes';
import { useAuthStore } from '../lib/store';

export function CreateWheel() {
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [labels, setLabels] = React.useState<string[]>([
    'Emma',
    'Liam',
    'Olivia',
    'Noah',
    'Ava',
    'Lucas',
    'Sophia'
  ]);
  const [isPublic, setIsPublic] = React.useState(true);
  const [spinning, setSpinning] = React.useState(false);
  const [selectedLabel, setSelectedLabel] = React.useState<string | null>(null);
  const [showWinner, setShowWinner] = React.useState(false);
  const user = useAuthStore((state) => state.user);
  const [activeType, setActiveType] = React.useState<string>('');
  const [wheelSettings, setWheelSettings] = React.useState({
    spinDuration: 5,
    textSize: 14,
    fontFamily: 'Arial',
    animationStyle: 'smooth' as const
  });

  const [selectedCategory, setSelectedCategory] = React.useState<string>('');
  const [categories, setCategories] = React.useState<Array<{ id: string; name: string }>>([]);

  const handleWheelTypeSelect = (typeId: string) => {
    setActiveType(typeId);
    const wheelType = wheelTypes[typeId];
    if (wheelType) {
      setTitle(wheelType.title);
      setDescription(wheelType.description);
      setLabels(wheelType.labels);
      if (wheelType.settings) {
        // Apply any special settings
      }
    }
  };

  React.useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('id, name')
        .order('name');
      
      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  }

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
    if (!user) return;

    try {
      const { data: wheel, error: wheelError } = await supabase
        .from('wheels')
        .insert({
          title,
          description: description || null,
          is_public: isPublic,
          category_id: selectedCategory || null,
          user_id: user.id,
        })
        .select()
        .single();

      if (wheelError) throw wheelError;

      const { error: labelsError } = await supabase.from('wheel_labels').insert(
        labels
          .filter(Boolean)
          .map((text, index) => ({
            wheel_id: wheel.id,
            text,
            position: index,
          }))
      );

      if (labelsError) throw labelsError;

      // Reset form
      setTitle('');
      setDescription('');
      setLabels(['']);
      setIsPublic(true);
    } catch (error) {
      console.error('Error saving wheel:', error);
    }
  };

  const validLabels = labels.filter(Boolean);

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Create Your Wheel</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {Object.values(wheelTypes).map((type) => (
            <button
              key={type.id}
              onClick={() => handleWheelTypeSelect(type.id)}
              className={`p-4 rounded-lg text-center transition-all ${
                activeType === type.id
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-gradient-to-br hover:scale-105 hover:shadow-md ' + 
                  ({
                    prize: 'from-purple-500 to-pink-500 text-white',
                    team: 'from-blue-500 to-cyan-500 text-white',
                    names: 'from-green-500 to-emerald-500 text-white',
                    decision: 'from-orange-500 to-amber-500 text-white',
                    fortune: 'from-indigo-500 to-violet-500 text-white',
                    lucky: 'from-red-500 to-rose-500 text-white',
                  }[type.id])
              }`}
            >
              <h3 className="font-semibold text-sm mb-1">{type.title}</h3>
              <p className="text-xs opacity-90">{type.description}</p>
            </button>
          ))}
        </div>
        
        {!user && (
          <p className="text-sm text-gray-500 text-center">
            Sign in to save your wheels
          </p>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="What's this wheel for?"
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

        {user && (
          <Button
            onClick={handleSave}
            disabled={!title || validLabels.length < 2}
            className="w-full"
          >
            Save Wheel
          </Button>
        )}
      </div>

      <div className="flex flex-col items-center space-y-4">
        <WheelCanvas
          wheelId={undefined}
          labels={validLabels.length > 0 ? validLabels : ['Add some labels!']}
          colors={getWheelColors(Math.max(validLabels.length, 1))}
          spinning={spinning || false}
          customSettings={wheelSettings}
          onSpinComplete={(label) => {
            setSpinning(false);
            setSelectedLabel(label);
            setShowWinner(true);
          }}
        />
          
        <div className="mt-4 space-y-4 border-t pt-4">
          <h3 className="font-medium text-gray-900">Wheel Settings</h3>
            
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Spin Duration (seconds)
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={wheelSettings.spinDuration}
                onChange={(e) => setWheelSettings(prev => ({
                  ...prev,
                  spinDuration: Number(e.target.value)
                }))}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
              
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Text Size (px)
              </label>
              <input
                type="number"
                min="10"
                max="24"
                value={wheelSettings.textSize}
                onChange={(e) => setWheelSettings(prev => ({
                  ...prev,
                  textSize: Number(e.target.value)
                }))}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
              
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Font Family
              </label>
              <select
                value={wheelSettings.fontFamily}
                onChange={(e) => setWheelSettings(prev => ({
                  ...prev,
                  fontFamily: e.target.value
                }))}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="Arial">Arial</option>
                <option value="Helvetica">Helvetica</option>
                <option value="Times New Roman">Times New Roman</option>
                <option value="Courier New">Courier New</option>
              </select>
            </div>
              
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Animation Style
              </label>
              <select
                value={wheelSettings.animationStyle}
                onChange={(e) => setWheelSettings(prev => ({
                  ...prev,
                  animationStyle: e.target.value as 'smooth' | 'bouncy' | 'elastic'
                }))}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="smooth">Smooth</option>
                <option value="bouncy">Bouncy</option>
                <option value="elastic">Elastic</option>
              </select>
            </div>
          </div>
        </div>

        <Button
          onClick={() => setSpinning(true)}
          disabled={spinning || validLabels.length < 2}
          size="lg"
        >
          {spinning ? 'Spinning...' : 'Test Spin!'}
        </Button>

        {showWinner && selectedLabel && !spinning && (
          <WinnerModal
            winner={selectedLabel}
            onClose={() => setShowWinner(false)}
          />
        )}
      </div>
    </div>
  );
}