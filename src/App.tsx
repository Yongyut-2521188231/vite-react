import { useState } from 'react'
import './App.css'

type InputKey = 'supplement' | 'creatinine' | 'albumin' | 'weight'

const fields: { key: InputKey; label: string; detail: string }[] = [
  { key: 'supplement', label: 'Vitamin D2 supplement', detail: 'IU/week' },
  { key: 'creatinine', label: 'Serum creatinine', detail: '' },
  { key: 'albumin', label: 'Serum albumin', detail: '' },
  { key: 'weight', label: 'Weight', detail: '' },
]

function App() {
  const [values, setValues] = useState<Record<InputKey, string>>({
    supplement: '',
    creatinine: '',
    albumin: '',
    weight: '',
  })

  const allValuesProvided = Object.values(values).every((value) => value.trim() !== '')
  const result = allValuesProvided
    ? 30.326 +
      0.00041 * Number(values.supplement) +
      5.386 * Number(values.creatinine) -
      4.081 * Number(values.albumin) -
      0.186 * Number(values.weight)
    : null

  return (
    <main className="page">
      <section className="calculator" aria-labelledby="page-title">
        <div className="eyebrow">VITAMIN D ESTIMATOR</div>
        <h1 id="page-title">คำนวณระดับวิตามิน D ที่เพิ่ม</h1>
        <p className="intro">
          กรอกข้อมูลทั้ง 4 ค่าเพื่อประมาณระดับวิตามิน D ที่เพิ่มขึ้น
        </p>

        <div className="input-grid">
          {fields.map(({ key, label, detail }, index) => (
            <label className="field" htmlFor={key} key={key}>
              <span className="field-heading">
                <span className="field-number">0{index + 1}</span>
                <span>{label}</span>
              </span>
              <span className="input-wrap">
                <input
                  id={key}
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={values[key]}
                  onChange={(event) =>
                    setValues((current) => ({ ...current, [key]: event.target.value }))
                  }
                  placeholder="กรอกค่า"
                  aria-label={`${label}${detail ? ` (${detail})` : ''}`}
                />
                {detail && <span className="unit">{detail}</span>}
              </span>
            </label>
          ))}
        </div>

        <section className="result" aria-live="polite" aria-label="ผลการคำนวณ">
          <div>
            <div className="result-label">ระดับวิตามิน D ที่เพิ่ม</div>
            <div className="result-hint">
              {result === null ? 'กรอกข้อมูลให้ครบเพื่อดูผลลัพธ์' : 'ค่าประมาณจากสูตรที่ระบุ'}
            </div>
          </div>
          <output className="result-value">
            {result === null || !Number.isFinite(result) ? '—' : result.toFixed(2)}
          </output>
        </section>

        <p className="formula">
          30.326 + 0.00041 × Vitamin D2 supplement + 5.386 × serum creatinine
          − 4.081 × serum albumin − 0.186 × weight
        </p>
        <p className="disclaimer">
          ผลลัพธ์เป็นค่าประมาณจากสูตร ไม่ใช่การวินิจฉัยหรือคำแนะนำทางการแพทย์
        </p>
      </section>
    </main>
  )
}

export default App
