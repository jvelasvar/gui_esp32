import React, { useState, useEffect, useCallback, useRef } from 'react';
import SensorChart from './components/SensorChart';
import VideoFeed from './components/VideoFeed';
import StatCard from './components/StatCard';
import { SensorDataPoint } from './types';
import { PlayIcon, StopIcon, SensorIcon, SignalIcon } from './components/Icons';

const MAX_DATA_POINTS = 50;

const App: React.FC = () => {
  const [sensorData, setSensorData] = useState<SensorDataPoint[]>([]);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [isVideoOn, setIsVideoOn] = useState<boolean>(false);
  
  // Fix: Changed NodeJS.Timeout to number for browser compatibility.
  const simulationIntervalRef = useRef<number | null>(null);

  const generateDataPoint = useCallback((lastData?: SensorDataPoint): SensorDataPoint => {
    const newTimestamp = Date.now();
    const fluctuate = (value: number) => {
        return Math.max(0, Math.min(100, value + (Math.random() - 0.5) * 5));
    }

    if (lastData) {
        return {
            timestamp: newTimestamp,
            sensor1: fluctuate(lastData.sensor1),
            sensor2: fluctuate(lastData.sensor2),
            sensor3: fluctuate(lastData.sensor3),
        };
    }

    return {
      timestamp: newTimestamp,
      sensor1: 50 + (Math.random() - 0.5) * 20,
      sensor2: 30 + (Math.random() - 0.5) * 15,
      sensor3: 70 + (Math.random() - 0.5) * 10,
    };
  }, []);

  useEffect(() => {
    if (isSimulating) {
      simulationIntervalRef.current = window.setInterval(() => {
        setSensorData(prevData => {
          const newDataPoint = generateDataPoint(prevData[prevData.length - 1]);
          const updatedData = [...prevData, newDataPoint];
          if (updatedData.length > MAX_DATA_POINTS) {
            return updatedData.slice(updatedData.length - MAX_DATA_POINTS);
          }
          return updatedData;
        });
      }, 1000);
    } else {
      if (simulationIntervalRef.current) {
        clearInterval(simulationIntervalRef.current);
      }
    }

    return () => {
      if (simulationIntervalRef.current) {
        clearInterval(simulationIntervalRef.current);
      }
    };
  }, [isSimulating, generateDataPoint]);
  
  const handleToggleSimulation = () => {
      if (!isSimulating) {
          // Start with fresh data
          setSensorData([generateDataPoint()]);
      }
      setIsSimulating(prev => !prev);
  }

  const latestData = sensorData[sensorData.length - 1] || { sensor1: 0, sensor2: 0, sensor3: 0 };

  return (
    <div className="min-h-screen bg-base text-text p-4 sm:p-6 lg:p-8">
      <main className="max-w-7xl mx-auto">
        <header className="mb-8">
            <h1 className="text-4xl font-bold text-text flex items-center">
                <SensorIcon />
                <span className="ml-3">ESP32 Sensor Dashboard</span>
            </h1>
            <p className="text-subtle mt-2">A modern interface for monitoring simulated sensor data and live video.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="lg:col-span-2 bg-surface rounded-lg shadow-lg p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
              <h2 className="text-xl font-bold flex items-center mb-2 sm:mb-0">
                <SignalIcon />
                <span className="ml-2">Real-time Sensor Signals</span>
              </h2>
              <button 
                onClick={handleToggleSimulation}
                className={`flex items-center justify-center px-4 py-2 rounded-md font-semibold transition-colors text-white ${isSimulating ? 'bg-love hover:bg-rose' : 'bg-pine hover:bg-green-400'}`}
              >
                {isSimulating ? <StopIcon /> : <PlayIcon />}
                <span className="ml-2">{isSimulating ? 'Stop Simulation' : 'Start Simulation'}</span>
              </button>
            </div>
            
            <div className="mb-6">
                <SensorChart data={sensorData} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard title="Sensor 1" value={latestData.sensor1} icon={<SignalIcon />} colorClass="border-foam" />
              <StatCard title="Sensor 2" value={latestData.sensor2} icon={<SignalIcon />} colorClass="border-pine" />
              <StatCard title="Sensor 3" value={latestData.sensor3} icon={<SignalIcon />} colorClass="border-gold" />
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <VideoFeed isActive={isVideoOn} onToggle={() => setIsVideoOn(prev => !prev)} />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
