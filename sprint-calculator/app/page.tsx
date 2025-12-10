'use client';

import { useState } from 'react';

interface Developer {
  id: string;
  name: string;
  daysOff: number;
}

interface CapacityResult {
  developerName: string;
  availableDays: number;
  hoursPerDay: number;
  ceremonyHoursPerDay: number;
  totalHours: number;
  availableHours: number;
}

interface TeamCapacity {
  totalCapacity: number;
  developerCapacities: CapacityResult[];
}

export default function Home() {
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [name, setName] = useState('');
  const [daysOff, setDaysOff] = useState('0');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editDaysOff, setEditDaysOff] = useState('');
  const [sprintDuration, setSprintDuration] = useState('');
  const [ceremonyHours, setCeremonyHours] = useState('');
  const [capacityResult, setCapacityResult] = useState<TeamCapacity | null>(null);

  const addDeveloper = () => {
    if (name.trim() && daysOff !== '') {
      const newDeveloper: Developer = {
        id: Date.now().toString(),
        name: name.trim(),
        daysOff: parseInt(daysOff),
      };
      setDevelopers([...developers, newDeveloper]);
      setName('');
      setDaysOff('0');
    }
  };

  const removeDeveloper = (id: string) => {
    setDevelopers(developers.filter((dev) => dev.id !== id));
  };

  const startEditing = (dev: Developer) => {
    setEditingId(dev.id);
    setEditName(dev.name);
    setEditDaysOff(dev.daysOff.toString());
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditName('');
    setEditDaysOff('');
  };

  const saveEdit = (id: string) => {
    if (editName.trim() && editDaysOff.trim()) {
      setDevelopers(
        developers.map((dev) =>
          dev.id === id
            ? { ...dev, name: editName.trim(), daysOff: parseInt(editDaysOff) }
            : dev
        )
      );
      cancelEditing();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addDeveloper();
    }
  };

  const handleEditKeyPress = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter') {
      saveEdit(id);
    }
    if (e.key === 'Escape') {
      cancelEditing();
    }
  };

  const calculateCapacity = () => {
    if (!sprintDuration || !ceremonyHours || developers.length === 0) {
      alert('Please fill in Sprint Duration, Ceremony Hours, and add at least one developer');
      return;
    }

    const sprintDays = parseInt(sprintDuration);
    const weeklyHours = parseFloat(ceremonyHours);
    const hoursPerDay = 8; // Standard 8-hour workday

    // Calculate weeks in sprint
    const weeksInSprint = sprintDays / 7;
    const ceremonyHoursPerDay = weeklyHours / 5; // Distribute weekly hours across 5 working days

    const developerCapacities: CapacityResult[] = developers.map((dev) => {
      // Available days = sprint duration - days off
      const availableDays = sprintDays - dev.daysOff;
      
      // Total potential hours
      const totalHours = availableDays * hoursPerDay;
      
      // Available hours after subtracting ceremony hours
      const ceremonyHours = availableDays * ceremonyHoursPerDay;
      const availableHours = totalHours - ceremonyHours;

      return {
        developerName: dev.name,
        availableDays,
        hoursPerDay,
        ceremonyHoursPerDay,
        totalHours,
        availableHours: Math.max(0, availableHours), // Ensure non-negative
      };
    });

    const totalCapacity = developerCapacities.reduce((sum, dev) => sum + dev.availableHours, 0);

    setCapacityResult({
      totalCapacity,
      developerCapacities,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Sprint Capacity Calculator</h1>
          <p className="mt-2 text-lg text-gray-600">Manage your development team's capacity</p>
        </div>

        {/* Sprint Configuration Section */}
        <div className="mb-8 rounded-lg bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-2xl font-semibold text-gray-900">Sprint Configuration</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="sprintDuration" className="block text-sm font-medium text-gray-700">
                Sprint Duration (Days)
              </label>
              <input
                id="sprintDuration"
                type="number"
                value={sprintDuration}
                onChange={(e) => setSprintDuration(e.target.value)}
                placeholder="e.g., 14"
                min="1"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label htmlFor="ceremonyHours" className="block text-sm font-medium text-gray-700">
                Ceremony Hours (Per Week)
              </label>
              <input
                id="ceremonyHours"
                type="number"
                value={ceremonyHours}
                onChange={(e) => setCeremonyHours(e.target.value)}
                placeholder="e.g., 5"
                min="0"
                step="0.5"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="flex h-full flex-col rounded-lg bg-white p-8 shadow-lg">
              <h2 className="mb-6 text-xl font-semibold text-gray-900">Add Developer</h2>

              <div className="flex flex-grow flex-col space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Developer Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Enter name"
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label htmlFor="daysOff" className="block text-sm font-medium text-gray-700">
                    Number of Days Off
                  </label>
                  <input
                    id="daysOff"
                    type="number"
                    value={daysOff}
                    onChange={(e) => setDaysOff(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="0"
                    min="0"
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div className="mt-auto space-y-2">
                  <button
                    onClick={addDeveloper}
                    className="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  >
                    Add Developer
                  </button>

                  <button
                    onClick={calculateCapacity}
                    className="w-full rounded-md bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                  >
                    Calculate Capacity
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Developers List Section */}
          <div className="lg:col-span-2">
            <div className="flex h-full flex-col rounded-lg bg-white p-8 shadow-lg">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  Team Members ({developers.length})
                </h2>
              </div>

              {developers.length > 0 ? (
                <div className="space-y-3">
                  {developers.map((dev) => (
                    <div
                      key={dev.id}
                      className="rounded-lg border border-gray-200 bg-gradient-to-r from-indigo-50 to-blue-50 p-4 transition-all hover:shadow-md"
                    >
                      {editingId === dev.id ? (
                        /* Edit Mode */
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              onKeyDown={(e) => handleEditKeyPress(e, dev.id)}
                              autoFocus
                              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Days Off</label>
                            <input
                              type="number"
                              value={editDaysOff}
                              onChange={(e) => setEditDaysOff(e.target.value)}
                              onKeyDown={(e) => handleEditKeyPress(e, dev.id)}
                              min="0"
                              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            />
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => saveEdit(dev.id)}
                              className="flex-1 rounded-md bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEditing}
                              className="flex-1 rounded-md bg-gray-400 px-3 py-2 text-sm font-medium text-white hover:bg-gray-500"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* View Mode */
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900">{dev.name}</p>
                            <p className="text-sm text-gray-600">
                              <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-orange-800">
                                {dev.daysOff} day{dev.daysOff !== 1 ? 's' : ''} off
                              </span>
                            </p>
                          </div>
                          <div className="ml-4 flex gap-2">
                            <button
                              onClick={() => startEditing(dev)}
                              className="rounded-md bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-200"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => removeDeveloper(dev.id)}
                              className="rounded-md bg-red-100 px-3 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-200"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-gray-300 py-12">
                  <p className="text-center text-gray-500">
                    <span className="block text-lg font-medium">No developers added yet</span>
                    <span className="block text-sm">Add a developer using the form to get started</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Capacity Results Section */}
        {capacityResult && (
          <div className="mt-8 rounded-lg bg-white p-8 shadow-lg">
            <h2 className="mb-6 text-2xl font-semibold text-gray-900">Sprint Capacity Results</h2>
            
            {/* Total Capacity */}
            <div className="mb-8 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 p-6 border border-green-200">
              <p className="text-sm font-medium text-gray-600">Total Team Capacity</p>
              <p className="text-4xl font-bold text-green-600">{capacityResult.totalCapacity.toFixed(2)} hours</p>
            </div>

            {/* Individual Developer Capacity */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Developer Breakdown</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Developer</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Available Days</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Total Hours</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Ceremony Hours</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Available Hours</th>
                    </tr>
                  </thead>
                  <tbody>
                    {capacityResult.developerCapacities.map((dev, idx) => (
                      <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{dev.developerName}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{dev.availableDays} days</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{dev.totalHours.toFixed(1)} h</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{(dev.totalHours - dev.availableHours).toFixed(1)} h</td>
                        <td className="px-4 py-3 text-sm font-semibold text-green-600">{dev.availableHours.toFixed(2)} h</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

