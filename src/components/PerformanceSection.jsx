import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import blastFreezerTransparentImg from '../assets/images/blast-freezer-transparent.png';

const CALCULATOR_MODELS = [
  {
    id: 'blast-freezer-10-std',
    label: '10 уровней',
    kgPerCycle: 20,
    freezeMin: 120,
    coolMin: 80,
    power: '2.8 кВт'
  },
  {
    id: 'blast-freezer-10-pro',
    label: '10 ур. PRO',
    kgPerCycle: 20,
    freezeMin: 90,
    coolMin: 60,
    power: '3.5 кВт'
  },
  {
    id: 'blast-freezer-12',
    label: '12 уровней',
    kgPerCycle: 24,
    freezeMin: 75,
    coolMin: 55,
    power: '3.6 кВт'
  },
  {
    id: 'blast-freezer-15',
    label: '15 уровней',
    kgPerCycle: 35,
    freezeMin: 90,
    coolMin: 55,
    power: '4.2 кВт'
  },
  {
    id: 'blast-freezer-20-pro',
    label: '20 ур. 6.6 кВт',
    kgPerCycle: 40,
    freezeMin: 50,
    coolMin: 35,
    power: '6.6 кВт'
  }
];

export default function PerformanceSection({ onSelectProduct }) {
  const [selectedIdx, setSelectedIdx] = useState(2); // Default: 12 levels flagship
  const [cycles, setCycles] = useState(4);

  const model = CALCULATOR_MODELS[selectedIdx];
  const totalKg = model.kgPerCycle * cycles;
  const totalHours = ((model.freezeMin * cycles) / 60).toFixed(1);
  // Conventional cabinet takes ~4.5 hours per batch
  const conventionalHours = (4.5 * cycles).toFixed(0);

  return (
    <section id="performance" className="performance-section" aria-labelledby="performance-heading">
      <div className="container">
        {/* Header */}
        <div className="performance-header">
          <div className="performance-header-left">
            <span className="section-eyebrow eyebrow-light font-mono">[02] КАЛЬКУЛЯТОР ПРОИЗВОДИТЕЛЬНОСТИ</span>
            <h2 id="performance-heading" className="section-title title-light">Меньше ожидания.<br />Больше рабочих циклов.</h2>
          </div>
          <div className="performance-header-right">
            <p>Шоковое охлаждение сохраняет клеточную структуру продукта без потери сока и массы. Рассчитайте объём заморозки за смену под нужную модель.</p>
          </div>
        </div>

        {/* Content Grid */}
        <div className="performance-grid">
          {/* Left Media Card */}
          <div className="perf-media-card">
            <div className="perf-media-inner">
              <img 
                src={blastFreezerTransparentImg} 
                alt="Шкаф шоковой заморозки Кобальт"
                className="perf-img"
                width={400}
                height={440}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="perf-media-badge font-mono">
              Старт заморозки через 2 минуты · оттайка горячим газом
            </div>
          </div>

          {/* Right Interactive Shift Calculator */}
          <div className="perf-calc-card">
            <div className="calc-block">
              <span className="calc-label font-mono">1. ВЫБЕРИТЕ МОДЕЛЬ ШКАФА:</span>
              <div className="calc-model-pills" role="group" aria-label="Выбор модели шкафа">
                {CALCULATOR_MODELS.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`calc-pill font-mono ${selectedIdx === idx ? 'active' : ''}`}
                    onClick={() => setSelectedIdx(idx)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="calc-block">
              <div className="calc-slider-head">
                <span className="calc-label font-mono">2. ЦИКЛОВ ЗА СМЕНУ:</span>
                <span className="calc-cycles-val font-mono">{cycles} {cycles === 1 ? 'цикл' : cycles < 5 ? 'цикла' : 'циклов'}</span>
              </div>
              <input
                type="range"
                min="1"
                max="6"
                step="1"
                value={cycles}
                onChange={(e) => setCycles(Number(e.target.value))}
                className="calc-range-slider"
                aria-label="Количество циклов заморозки за смену"
              />
              <div className="calc-range-ticks font-mono">
                <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span>
              </div>
            </div>

            {/* Live Timeline Comparison */}
            <div className="perf-timeline-item">
              <div className="timeline-title-row">
                <span className="timeline-title font-mono">Заморозка (+20 → −18 °C)</span>
                <span className="timeline-tag font-mono">{model.kgPerCycle} кг за {model.freezeMin} мин</span>
              </div>
              <div className="timeline-bar">
                <div 
                  className="timeline-fill" 
                  style={{ width: `${Math.min(100, Math.round((130 - model.freezeMin) * 0.9 + 30))}%` }}
                ></div>
              </div>
            </div>

            {/* Live Output Metrics */}
            <div className="perf-metrics-row">
              <div className="metric-box">
                <span className="metric-num font-mono">{totalKg} кг</span>
                <span className="metric-label">партия за смену ({totalHours} ч)</span>
              </div>
              <div className="metric-box">
                <span className="metric-num font-mono">{model.coolMin} мин</span>
                <span className="metric-label">охлаждение +90 → +3 °C</span>
              </div>
              <div className="metric-box">
                <span className="metric-num font-mono">~{conventionalHours} ч</span>
                <span className="metric-label">заняло бы в обычном шкафу</span>
              </div>
            </div>

            <div className="perf-action-row">
              <button
                type="button"
                className="perf-spec-link"
                onClick={() => onSelectProduct(model.id)}
              >
                <span>Открыть паспорт: {model.label} ({model.power})</span>
                <ArrowRight size={18} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
