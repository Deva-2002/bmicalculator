import React, { useState } from 'react';
import { Card } from '@/components/ui/card';

interface BMIResult {
  bmi: number;
  category: string;
  categoryColor: string;
  description: string;
}

const BMICalculator = () => {
  const [height, setHeight] = useState('175');
  const [weight, setWeight] = useState('70');
  const [result, setResult] = useState<BMIResult | null>(null);
  const [errors, setErrors] = useState<{height?: string; weight?: string}>({});

  const getBMICategory = (bmi: number): { category: string; categoryColor: string; description: string } => {
    if (bmi < 18.5) {
      return {
        category: 'Underweight',
        categoryColor: 'result-warning',
        description: 'Below normal weight range. Consider consulting a healthcare provider.'
      };
    } else if (bmi < 25) {
      return {
        category: 'Normal Weight',
        categoryColor: 'result-success',
        description: 'Healthy weight range. Maintain current lifestyle.'
      };
    } else if (bmi < 30) {
      return {
        category: 'Overweight',
        categoryColor: 'result-warning',
        description: 'Above normal weight range. Consider lifestyle modifications.'
      };
    } else {
      return {
        category: 'Obese',
        categoryColor: 'result-error',
        description: 'Significantly above normal weight. Consult healthcare provider.'
      };
    }
  };

  const validateInputs = () => {
    const newErrors: {height?: string; weight?: string} = {};
    
    if (!height || parseFloat(height) <= 0) {
      newErrors.height = 'Height must be a positive number';
    }
    if (!weight || parseFloat(weight) <= 0) {
      newErrors.weight = 'Weight must be a positive number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateBMI = () => {
    console.log('BMI Calculate button clicked');
    console.log('Height:', height, 'Weight:', weight);
    
    if (!validateInputs()) {
      console.log('Validation failed');
      return;
    }

    const heightInM = parseFloat(height) / 100; // Convert cm to meters
    const weightInKg = parseFloat(weight);
    console.log('Height in meters:', heightInM, 'Weight in kg:', weightInKg);
    
    const bmi = weightInKg / (heightInM * heightInM);
    console.log('Calculated BMI:', bmi);
    
    const categoryData = getBMICategory(bmi);
    console.log('Category data:', categoryData);
    
    const resultData = {
      bmi: Math.round(bmi * 10) / 10,
      ...categoryData
    };
    
    console.log('Setting result:', resultData);
    setResult(resultData);
  };

  return (
    <div className="calculator-card w-full max-w-md">
      <h2 className="text-2xl font-heading font-semibold mb-6 text-center">BMI Calculator</h2>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="bmi-height" className="block text-sm font-medium mb-2">
            Height (cm)
          </label>
          <input
            id="bmi-height"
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
          <label htmlFor="bmi-weight" className="block text-sm font-medium mb-2">
            Weight (kg)
          </label>
          <input
            id="bmi-weight"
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

        <button
          onClick={calculateBMI}
          className="btn-primary w-full"
          type="button"
        >
          Calculate BMI
        </button>

        {result && (
          <div className={`result-card ${result.categoryColor}`}>
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Your BMI Result</h3>
              <div className="text-3xl font-bold mb-2">{result.bmi}</div>
              <div className="text-lg font-medium mb-2">{result.category}</div>
              <p className="text-sm opacity-90">{result.description}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BMICalculator;