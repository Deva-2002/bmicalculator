import React, { useState } from 'react';
import BMICalculator from '@/components/BMICalculator';
import FFMICalculator from '@/components/FFMICalculator';
import AdBanner from '@/components/AdBanner';
import heroImage from '@/assets/calculator-hero.jpg';

const Index = () => {
  const [activeTab, setActiveTab] = useState<'bmi' | 'ffmi'>('bmi');

  return (
    <div className="min-h-screen">
      {/* Header with SEO */}
      <header className="bg-card border-b border-border shadow-card">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-heading font-bold text-foreground mb-2">
              BMI & FFMI Calculator
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional Body Mass Index and Fat-Free Mass Index calculator for accurate health and fitness assessment
            </p>
          </div>
        </div>
        
        {/* Top Ad Banner */}
        <div className="max-w-6xl mx-auto px-4 pb-4">
          <AdBanner position="top" size="small" />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <div className="relative mb-8">
            <img 
              src={heroImage} 
              alt="Professional BMI and FFMI Calculator Tool"
              className="w-full max-w-4xl mx-auto rounded-lg shadow-elevated"
              loading="eager"
            />
          </div>
          
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-heading font-semibold mb-4">
              Calculate Your Health Metrics Instantly
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Get accurate BMI and FFMI calculations with professional-grade formulas. 
              Understand your body composition and receive personalized health category assessments.
            </p>
          </div>
        </section>

        {/* Calculator Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-heading font-bold mb-4">Choose Your Calculator</h2>
            <div className="flex justify-center mb-6">
              <div className="bg-muted rounded-lg p-1 flex">
                <button
                  onClick={() => setActiveTab('bmi')}
                  className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                    activeTab === 'bmi' 
                      ? 'btn-primary' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  BMI Calculator
                </button>
                <button
                  onClick={() => setActiveTab('ffmi')}
                  className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                    activeTab === 'ffmi' 
                      ? 'btn-secondary' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  FFMI Calculator
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            {activeTab === 'bmi' && <BMICalculator />}
            {activeTab === 'ffmi' && <FFMICalculator />}
          </div>
        </section>

        {/* Middle Ad Banner */}
        <div className="mb-12">
          <AdBanner position="middle" size="medium" />
        </div>

        {/* Information Section */}
        <section className="mb-12">
          <div className="grid md:grid-cols-2 gap-8">
            <article className="calculator-card">
              <h3 className="text-xl font-heading font-semibold mb-4">About BMI (Body Mass Index)</h3>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  <strong className="text-foreground">BMI Formula:</strong> Weight (kg) ÷ Height (m)²
                </p>
                <p>
                  BMI is a widely used screening tool that indicates whether a person has a healthy body weight 
                  for their height. It's used by healthcare professionals worldwide as an initial assessment.
                </p>
                <div>
                  <p className="font-medium text-foreground mb-2">BMI Categories:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Underweight: Below 18.5</li>
                    <li>• Normal Weight: 18.5 - 24.9</li>
                    <li>• Overweight: 25.0 - 29.9</li>
                    <li>• Obese: 30.0 and above</li>
                  </ul>
                </div>
              </div>
            </article>

            <article className="calculator-card">
              <h3 className="text-xl font-heading font-semibold mb-4">About FFMI (Fat-Free Mass Index)</h3>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  <strong className="text-foreground">FFMI Formula:</strong> Lean Mass (kg) ÷ Height (m)² + 6.1 × (1.8 - Height)
                </p>
                <p>
                  FFMI measures muscle mass relative to height, providing a better assessment of body composition 
                  than BMI alone. It's particularly useful for athletes and fitness enthusiasts.
                </p>
                <div>
                  <p className="font-medium text-foreground mb-2">FFMI Categories:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Below Average: Below 16</li>
                    <li>• Average: 16 - 17</li>
                    <li>• Above Average: 18 - 19</li>
                    <li>• Excellent: 20 - 21</li>
                    <li>• Superior: 22+</li>
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-12">
          <div className="calculator-card">
            <h3 className="text-2xl font-heading font-bold mb-6 text-center">Frequently Asked Questions</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-foreground mb-2">How accurate are BMI and FFMI calculations?</h4>
                <p className="text-muted-foreground">
                  Both calculations use scientifically validated formulas. BMI is accurate for general population screening, 
                  while FFMI provides more detailed body composition analysis when body fat percentage is known.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-2">What's the difference between BMI and FFMI?</h4>
                <p className="text-muted-foreground">
                  BMI measures overall body mass relative to height, while FFMI specifically measures lean muscle mass. 
                  FFMI is more useful for athletes who may have high BMI due to muscle mass rather than fat.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-2">How do I measure my body fat percentage for FFMI?</h4>
                <p className="text-muted-foreground">
                  Body fat can be measured using DEXA scans, bioelectrical impedance scales, or calipers. 
                  For most accurate FFMI results, use professional measurement methods when possible.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Bottom Ad Banner */}
          <div className="mb-8">
            <AdBanner position="bottom" size="medium" />
          </div>
          
          <div className="text-center text-muted-foreground">
            <p className="mb-2">
              © 2024 BMI & FFMI Calculator. Professional health assessment tools for fitness and wellness.
            </p>
            <p className="text-sm">
              <strong>Disclaimer:</strong> This calculator is for informational purposes only. 
              Consult healthcare professionals for medical advice and personalized health assessments.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;