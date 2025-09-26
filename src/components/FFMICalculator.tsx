import React, { useState } from 'react';
import { Card } from '@/components/ui/card';

interface FFMIResult {
  ffmi: number;
  adjustedFFMI: number;
  category: string;
  categoryColor: string;
  description: string;
}

const FFMICalculator = () => {
  const [height, setHeight] = useState('175');
  const [weight, setWeight] = useState('70');
  const [bodyFat, setBodyFat] = useState('15');
  const [result, setResult] = useState<FFMIResult | null>(null);
  const [errors, setErrors] = useState<{height?: string; weight?: string; bodyFat?: string}>({});

  const getFFMICategory = (ffmi: number): { category: string; categoryColor: string; description: string } => {
    if (ffmi < 16) {
      return {
        category: 'Below Average',
        categoryColor: 'result-warning',
        description: 'Lower muscle mass. Consider strength training and proper nutrition.'
      };
    } else if (ffmi < 18) {
      return {
        category: 'Average',
        categoryColor: 'result-success',
        description: 'Normal muscle mass for general population.'
      };
    } else if (ffmi < 20) {
      return {
        category: 'Above Average',
        categoryColor: 'result-success',
        description: 'Good muscle development. Well above average.'
      };
    } else if (ffmi < 22) {
      return {
        category: 'Excellent',
        categoryColor: 'result-success',
        description: 'Excellent muscle development. High fitness level.'
      };
    } else {
      return {
        category: 'Superior',
        categoryColor: 'result-success',
        description: 'Superior muscle development. Elite athlete range.'
      };
    }
  };

  const validateInputs = () => {
    const newErrors: {height?: string; weight?: string; bodyFat?: string} = {};
    
    if (!height || parseFloat(height) <= 0) {
      newErrors.height = 'Height must be a positive number';
    }
    if (!weight || parseFloat(weight) <= 0) {
      newErrors.weight = 'Weight must be a positive number';
    }
    if (!bodyFat || parseFloat(bodyFat) < 0 || parseFloat(bodyFat) > 50) {
      newErrors.bodyFat = 'Body fat must be between 0% and 50%';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateFFMI = () => {
    console.log('FFMI Calculate button clicked');
    console.log('Height:', height, 'Weight:', weight, 'Body Fat:', bodyFat);
    
    if (!validateInputs()) {
      console.log('FFMI Validation failed');
      return;
    }

    const heightInM = parseFloat(height) / 100; // Convert cm to meters
    const weightInKg = parseFloat(weight);
    const bodyFatPercentage = parseFloat(bodyFat);
    
    console.log('FFMI inputs - Height in meters:', heightInM, 'Weight in kg:', weightInKg, 'Body fat %:', bodyFatPercentage);
    
    // Calculate lean mass
    const leanMass = weightInKg * (1 - bodyFatPercentage / 100);
    console.log('Lean mass:', leanMass);
    
    // Calculate FFMI
    const ffmi = leanMass / (heightInM * heightInM);
    console.log('Raw FFMI:', ffmi);
    
    // Calculate adjusted FFMI (normalized to 1.8m height)
    const adjustedFFMI = ffmi + 6.1 * (1.8 - heightInM);
    console.log('Adjusted FFMI:', adjustedFFMI);
    
    const categoryData = getFFMICategory(adjustedFFMI);
    console.log('FFMI Category data:', categoryData);
    
    const resultData = {
      ffmi: Math.round(ffmi * 10) / 10,
      adjustedFFMI: Math.round(adjustedFFMI * 10) / 10,
      ...categoryData
    };
    
    console.log('Setting FFMI result:', resultData);
    setResult(resultData);
  };

  return (
    <div className="calculator-card w-full max-w-md">
      <h2 className="text-2xl font-heading font-semibold mb-6 text-center">FFMI Calculator</h2>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="ffmi-height" className="block text-sm font-medium mb-2">
            Height (cm)
          </label>
          <input
            id="ffmi-height"
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter height in centimeters"
            className="calculator-input"
            min="1"
            step="0.1"
          />
          {errors.height && (
            <p className="text-error text-sm mt-1">{errors.height}</p>
          )}
        </div>

        <div>
          <label htmlFor="ffmi-weight" className="block text-sm font-medium mb-2">
            Weight (kg)
          </label>
          <input
            id="ffmi-weight"
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter weight in kilograms"
            className="calculator-input"
            min="1"
            step="0.1"
          />
          {errors.weight && (
            <p className="text-error text-sm mt-1">{errors.weight}</p>
          )}
        </div>

        <div>
          <label htmlFor="ffmi-bodyfat" className="block text-sm font-medium mb-2">
            Body Fat Percentage (%)
          </label>
          <input
            id="ffmi-bodyfat"
            type="number"
            value={bodyFat}
            onChange={(e) => setBodyFat(e.target.value)}
            placeholder="Enter body fat percentage"
            className="calculator-input"
            min="0"
            max="50"
            step="0.1"
          />
          {errors.bodyFat && (
            <p className="text-error text-sm mt-1">{errors.bodyFat}</p>
          )}
        </div>

        <button
          onClick={calculateFFMI}
          className="btn-secondary w-full"
          type="button"
        >
          Calculate FFMI
        </button>

        {result && (
          <div className={`result-card ${result.categoryColor}`}>
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Your FFMI Result</h3>
              <div className="space-y-1 mb-2">
                <div><span className="text-sm opacity-75">Raw FFMI:</span> <span className="text-xl font-bold">{result.ffmi}</span></div>
                <div><span className="text-sm opacity-75">Adjusted FFMI:</span> <span className="text-2xl font-bold">{result.adjustedFFMI}</span></div>
              </div>
              <div className="text-lg font-medium mb-2">{result.category}</div>
              <p className="text-sm opacity-90">{result.description}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FFMICalculator;