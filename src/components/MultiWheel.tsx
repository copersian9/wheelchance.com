import React from 'react';
import { Plus, Trash2, Play } from 'lucide-react';
import { Button } from './Button';
import { WheelCanvas } from './WheelCanvas';
import { WinnerModal } from './WinnerModal';
import { getWheelColors } from '../lib/utils';

interface WheelData {
  id: string;
  labels: string[];
  title: string;
}

const DEFAULT_WHEELS: WheelData[] = [
  {
    id: '1',
    title: 'Team 1',
    labels: ['John', 'Alice', 'Bob', 'Emma', 'Mike'],
  },
  {
    id: '2',
    title: 'Team 2',
    labels: ['Sarah', 'David', 'Lisa', 'Tom', 'Anna'],
  },
  {
    id: '3',
    title: 'Team 3',
    labels: ['James', 'Emily', 'Daniel', 'Sophia', 'Oliver'],
  },
];

export function MultiWheel() {
  const [wheels, setWheels] = React.useState<WheelData[]>(DEFAULT_WHEELS);
  const [runMode, setRunMode] = React.useState<'sequential' | 'simultaneous'>('sequential');
  const [spinning, setSpinning] = React.useState<Record<string, boolean>>({});
  const [winners, setWinners] = React.useState<Record<string, string>>({});
  const [showWinner, setShowWinner] = React.useState(false);
  const [currentWheelIndex, setCurrentWheelIndex] = React.useState(0);
  const [selectedLabel, setSelectedLabel] = React.useState<string>('');

  const handleAddWheel = () => {
    setWheels([
      ...wheels,
      {
        id: Date.now().toString(),
        title: `Wheel ${wheels.length + 1}`,
        labels: ['Label 1', 'Label 2', 'Label 3'],
      },
    ]);
  };

  const handleRemoveWheel = (id: string) => {
    setWheels(wheels.filter((wheel) => wheel.id !== id));
  };

  const handleLabelChange = (wheelId: string, index: number, value: string) => {
    setWheels(
      wheels.map((wheel) =>
        wheel.id === wheelId
          ? {
              ...wheel,
              labels: wheel.labels.map((label, i) => (i === index ? value : label)),
            }
          : wheel
      )
    );
  };

  const handleTitleChange = (wheelId: string, value: string) => {
    setWheels(
      wheels.map((wheel) =>
        wheel.id === wheelId ? { ...wheel, title: value } : wheel
      )
    );
  };

  const handleAddLabel = (wheelId: string) => {
    setWheels(
      wheels.map((wheel) =>
        wheel.id === wheelId
          ? { ...wheel, labels: [...wheel.labels, `Label ${wheel.labels.length + 1}`] }
          : wheel
      )
    );
  };

  const handleRemoveLabel = (wheelId: string, index: number) => {
    setWheels(
      wheels.map((wheel) =>
        wheel.id === wheelId
          ? {
              ...wheel,
              labels: wheel.labels.filter((_, i) => i !== index),
            }
          : wheel
      )
    );
  };

  const spinWheel = async (wheelId: string) => {
    setSpinning((prev) => ({ ...prev, [wheelId]: true }));
  };

  const handleSpinComplete = (wheelId: string, label: string) => {
    setSpinning((prev) => ({ ...prev, [wheelId]: false }));
    setWinners((prev) => ({ ...prev, [wheelId]: label }));
    const updatedWinners = { ...winners, [wheelId]: label };
    
    if (runMode === 'sequential') {
      const nextIndex = currentWheelIndex + 1;
      if (nextIndex < wheels.length) {
        setCurrentWheelIndex(nextIndex);
        spinWheel(wheels[nextIndex].id);
      } else {
        const allWinners = wheels.map(wheel => 
          `${wheel.title}: ${updatedWinners[wheel.id]}`
        ).join('\n');
        setShowWinner(true);
        setSelectedLabel(allWinners);
      }
    } else {
      const allComplete = wheels.every(
        (wheel) => !spinning[wheel.id] && (updatedWinners[wheel.id] || winners[wheel.id])
      );
      if (allComplete) {
        const allWinners = wheels.map(wheel => 
          `${wheel.title}: ${updatedWinners[wheel.id] || winners[wheel.id]}`
        ).join('\n');
        setShowWinner(true);
        setSelectedLabel(allWinners);
      }
    }
  };

  const startSpinning = () => {
    setWinners({});
    setShowWinner(false);
    setSelectedLabel('');
    setCurrentWheelIndex(0);

    if (runMode === 'sequential') {
      spinWheel(wheels[0].id);
    } else {
      wheels.forEach((wheel) => spinWheel(wheel.id));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-x-4">
          <Button
            variant={runMode === 'sequential' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setRunMode('sequential')}
          >
            Run One by One
          </Button>
          <Button
            variant={runMode === 'simultaneous' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setRunMode('simultaneous')}
          >
            Run All Together
          </Button>
        </div>
        <Button onClick={handleAddWheel} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Wheel
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {wheels.map((wheel) => (
          <div
            key={wheel.id}
            className="bg-white rounded-lg border shadow-sm p-4 space-y-4"
          >
            <div className="flex items-start justify-between">
              <input
                type="text"
                value={wheel.title}
                onChange={(e) => handleTitleChange(wheel.id, e.target.value)}
                className="text-lg font-medium border-none p-0 focus:ring-0"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleRemoveWheel(wheel.id)}
                className="text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-2">
              {wheel.labels.map((label, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={label}
                    onChange={(e) =>
                      handleLabelChange(wheel.id, index, e.target.value)
                    }
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRemoveLabel(wheel.id, index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                variant="outline"
                onClick={() => handleAddLabel(wheel.id)}
                size="sm"
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Label
              </Button>
            </div>

            <div className="pt-4">
              <WheelCanvas
                labels={wheel.labels}
                colors={getWheelColors(wheel.labels.length)}
                spinning={spinning[wheel.id] || false}
                onSpinComplete={(label) => handleSpinComplete(wheel.id, label)}
              />
              {winners[wheel.id] && (
                <p className="text-center mt-2 font-medium text-blue-600">
                  Winner: {winners[wheel.id]}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <Button
          size="lg"
          onClick={startSpinning}
          disabled={Object.values(spinning).some(Boolean)}
        >
          <Play className="h-5 w-5 mr-2" />
          {runMode === 'sequential' ? 'Spin One by One' : 'Spin All Wheels'}
        </Button>
      </div>

      {showWinner && (
        <WinnerModal
          winner={selectedLabel || ''}
          onClose={() => setShowWinner(false)}
        />
      )}
    </div>
  );
}